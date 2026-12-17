/* BioOréa — authentification Supabase (client public, RLS côté base). */
(function(){
  "use strict";
  const SUPABASE_URL="https://fmpujffglgjmmmbgjicd.supabase.co";
  const SUPABASE_PUBLISHABLE_KEY="sb_publishable_AlJFyYEdT8tseskoKZ4FvA_4aHSGQB5";
  const SITE_URL="https://lundici.github.io/AquaGuide/";
  const $=id=>document.getElementById(id);
  const status=$("accountStatus");
  const signedOut=$("accountSignedOut");
  const signedIn=$("accountSignedIn");
  const authForm=$("accountAuthForm");
  const recoveryForm=$("accountRecoveryForm");
  const usernameField=$("accountUsernameField");
  const confirmField=$("accountConfirmField");
  const modeToggle=$("accountModeToggle");
  const forgotButton=$("accountForgot");
  const submitButton=$("accountSubmit");
  const profileInput=$("accountProfileUsername");
  const identity=$("accountIdentity");
  let authMode="signup";
  let recoveryMode=false;
  let currentUser=null;
  let client=null;
  let pendingConfirmationEmail="";

  function message(value,isError){
    if(!status)return;
    status.textContent=value||"";
    status.style.color=isError?"#ffb4a9":"";
  }
  function showMode(){
    const isSignup=authMode==="signup";
    const username=$("accountUsername");
    const password=$("accountPassword");
    const confirm=$("accountPasswordConfirm");
    if(usernameField)usernameField.hidden=!isSignup;
    if(confirmField)confirmField.hidden=!isSignup;
    if(username)username.required=isSignup;
    if(confirm)confirm.required=isSignup;
    if(password)password.autocomplete=isSignup?"new-password":"current-password";
    if(submitButton)submitButton.textContent=isSignup?"Créer mon compte":"Se connecter";
    if(modeToggle)modeToggle.textContent=isSignup?"J’ai déjà un compte":"Créer un compte";
    if(forgotButton)forgotButton.hidden=isSignup;
  }
  function showSignedOut(){
    if(signedOut)signedOut.hidden=false;
    if(signedIn)signedIn.hidden=true;
  }
  async function syncProfile(user){
    if(!user)return;
    const username=(user.user_metadata&&user.user_metadata.username)||"";
    if(profileInput)profileInput.value=username;
    if(identity)identity.textContent="Connecté avec "+(user.email||"votre adresse e-mail")+".";
    try{
      if(username)localStorage.setItem("biorea-nickname",username);
      else localStorage.removeItem("biorea-nickname");
    }catch(_){}
  }
  function showSession(session){
    currentUser=session?.user||null;
    if(currentUser){
      if(signedOut)signedOut.hidden=true;
      if(signedIn)signedIn.hidden=false;
      syncProfile(currentUser);
    }else{
      showSignedOut();
      try{localStorage.removeItem("biorea-nickname");}catch(_){}
    }
  }

  message("Connexion au service de compte…");
  if(!window.supabase?.createClient){
    message("Le service de compte n’a pas pu se charger. Vérifiez votre connexion Internet puis rechargez la page.",true);
  }else{
    client=window.supabase.createClient(SUPABASE_URL,SUPABASE_PUBLISHABLE_KEY,{
      auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}
    });
    client.auth.getSession().then(({data,error})=>{
      if(error)message("Impossible de vérifier la session : "+(error.message||"erreur inconnue"),true);
      else if(!data?.session)message("Prêt : vous pouvez créer votre compte ou vous connecter.");
      showSession(data?.session||null);
    }).catch(error=>{
      message("Le service de compte ne répond pas. Vérifiez votre connexion puis réessayez.",true);
      console.error("BioOréa Auth getSession:",error);
    });
    client.auth.onAuthStateChange((event,session)=>{
      if(event==="PASSWORD_RECOVERY"){
        recoveryMode=true;
        if(authForm)authForm.hidden=true;
        if(recoveryForm)recoveryForm.hidden=false;
        showSignedOut();
        message("Choisissez un nouveau mot de passe.");
      }else if(event==="SIGNED_IN"||event==="TOKEN_REFRESHED"||event==="INITIAL_SESSION"){
        if(!recoveryMode)showSession(session);
      }else if(event==="SIGNED_OUT"){
        showSession(null);
      }
    });
  }

  if(authForm)authForm.addEventListener("submit",async event=>{
    event.preventDefault();
    if(!client){message("Connexion au service indisponible.",true);return;}
    const email=$("accountEmail").value.trim().toLowerCase();
    const password=$("accountPassword").value;
    const username=$("accountUsername").value.trim();
    if(password.length<8){message("Le mot de passe doit contenir au moins 8 caractères.",true);return;}
    submitButton.disabled=true;
    try{
      if(authMode==="signup"){
        if(!/^[A-Za-z0-9_-]{3,24}$/.test(username)){
          message("Le pseudo doit contenir 3 à 24 caractères : lettres, chiffres, tiret ou tiret bas.",true);return;
        }
        if(password!==$("accountPasswordConfirm").value){
          message("Les deux mots de passe ne correspondent pas.",true);return;
        }
        message("Création du compte en cours…");
        const {data,error}=await client.auth.signUp({
          email,password,
          options:{data:{username},emailRedirectTo:SITE_URL}
        });
        if(error)throw error;
        if(!data?.user){
          throw new Error("Supabase n’a pas renvoyé de compte utilisateur. Aucun compte n’a été confirmé.");
        }
        if(Array.isArray(data.user.identities)&&data.user.identities.length===0){
          throw new Error("Cette adresse e-mail est déjà associée à un compte. Connectez-vous ou utilisez « Mot de passe oublié ».");
        }
        if(data.session){
          pendingConfirmationEmail="";
          if(resendButton)resendButton.hidden=true;
          message("Compte créé et connecté. Bienvenue sur BioOréa !");
          showSession(data.session);
        }else{
          pendingConfirmationEmail=email;
          if(resendButton)resendButton.hidden=false;
          message("Compte créé dans Supabase. Il reste à confirmer : ouvrez le mail envoyé à "+email+". Si vous ne le voyez pas, vérifiez les courriers indésirables ou renvoyez le mail.");
          authForm.reset();
        }
      }else{
        const {data,error}=await client.auth.signInWithPassword({email,password});
        if(error)throw error;
        message("Connexion réussie.");
        showSession(data.session);
      }
    }catch(error){
      const detail=error?.message||"Une erreur est survenue.";
      const code=error?.code?" ["+error.code+"]":"";
      const statusCode=error?.status?" (HTTP "+error.status+")":"";
      message(detail+code+statusCode,true);
      console.error("BioOréa Auth:",error);
    }
    finally{submitButton.disabled=false;}
  });

  const resendButton=$("accountResendConfirmation");
  if(resendButton)resendButton.addEventListener("click",async()=>{
    if(!client||!pendingConfirmationEmail){message("Créez d’abord un compte pour demander un nouvel e-mail.",true);return;}
    resendButton.disabled=true;
    try{
      const {error}=await client.auth.resend({type:"signup",email:pendingConfirmationEmail,options:{emailRedirectTo:SITE_URL}});
      if(error)throw error;
      message("Demande envoyée. Vérifiez la boîte de réception et les courriers indésirables de "+pendingConfirmationEmail+".");
    }catch(error){
      const detail=error?.message||"Impossible de renvoyer le mail.";
      message(detail+(error?.code?" ["+error.code+"]":""),true);
    }finally{resendButton.disabled=false;}
  });
  if(modeToggle)modeToggle.addEventListener("click",()=>{
    authMode=authMode==="signup"?"signin":"signup";
    showMode();message("");
  });
  if(forgotButton)forgotButton.addEventListener("click",async()=>{
    if(!client)return;
    const email=$("accountEmail").value.trim();
    if(!email){message("Saisissez d’abord votre adresse e-mail.",true);return;}
    forgotButton.disabled=true;
    try{
      const {error}=await client.auth.resetPasswordForEmail(email,{redirectTo:SITE_URL});
      if(error)throw error;
      message("Si un compte correspond à cette adresse, un e-mail de réinitialisation vient d’être envoyé.");
    }catch(error){message(error.message||"Impossible d’envoyer l’e-mail.",true);}
    finally{forgotButton.disabled=false;}
  });
  if(recoveryForm)recoveryForm.addEventListener("submit",async event=>{
    event.preventDefault();
    const password=$("accountNewPassword").value;
    if(password.length<8){message("Le mot de passe doit contenir au moins 8 caractères.",true);return;}
    try{
      const {data,error}=await client.auth.updateUser({password});
      if(error)throw error;
      recoveryMode=false;
      recoveryForm.hidden=true;
      if(authForm)authForm.hidden=false;
      message("Mot de passe modifié. Votre compte est à jour.");
      if(data.user)showSession({user:data.user});
    }catch(error){message(error.message||"Impossible de modifier le mot de passe.",true);}
  });
  const profileForm=$("accountProfileForm");
  if(profileForm)profileForm.addEventListener("submit",async event=>{
    event.preventDefault();
    if(!currentUser||!client)return;
    const username=profileInput.value.trim();
    if(!/^[A-Za-z0-9_-]{3,24}$/.test(username)){
      message("Le pseudo doit contenir 3 à 24 caractères : lettres, chiffres, tiret ou tiret bas.",true);return;
    }
    try{
      const {error:metadataError}=await client.auth.updateUser({data:{username}});
      if(metadataError)throw metadataError;
      try{localStorage.setItem("biorea-nickname",username);}catch(_){}
      message("Pseudo enregistré sur votre compte BioOréa.");
    }catch(error){message(error.message||"Impossible d’enregistrer ce pseudo.",true);}
  });
  const signOut=$("accountSignOut");
  if(signOut)signOut.addEventListener("click",async()=>{
    if(!client)return;
    signOut.disabled=true;
    try{
      const {error}=await client.auth.signOut();
      if(error)throw error;
      message("Vous êtes déconnecté.");
    }catch(error){message(error.message||"La déconnexion a échoué.",true);}
    finally{signOut.disabled=false;}
  });
  showMode();
})();