// Inicializa o SDK do Facebook
$("#loginFacebook").hide();
window.fbAsyncInit = function() {
   FB.init({
     appId: '1455097015050370', // Substitua pelo seu App ID
     cookie: true,
     xfbml: true,
     version: 'v18.0'
   });
   
   // Verifica o status do login ao carregar a página
   FB.getLoginStatus(function(response) {
     statusChangeCallback(response);
     
   });
 };

 // Função para manipular a resposta do status do login
 function statusChangeCallback(response) {
   if (response.status === 'connected') {
     // Usuário está conectado
     obterInformacoesUsuario();
   } else {
     // Usuário não está conectado, mostra o botão de login do Facebook
     mostrarBotaoLogin();
   }
 }

    // Função chamada quando o usuário está conectado
    function obterInformacoesUsuario() {
      FB.api('/me', { fields: 'name,email,picture.width(150).height(150)' }, function(response) {
      //   console.log('Meu Nome: ' + response.name);
      //   console.log('Email: ' + response.email);
      //   console.log('Foto de Perfil: ' + response.picture.data.url);
        $("#alertLoginFacebook").html('Olá ' + response.name + ". Bem vindo de volta.")
        $("#loginFacebook").hide();
      });
    }

 // Função para exibir o botão de login do Facebook
 function mostrarBotaoLogin() {
   // Crie um botão ou link que chame a função `fazerLogin()`
   const botaoLogin = document.createElement('button');
   botaoLogin.textContent = 'Login com Facebook';
   botaoLogin.onclick = fazerLogin;
   document.body.appendChild(botaoLogin);
   $("#loginFacebook").show();
 }

 // Função para efetuar o login com o Facebook
 function fazerLogin() {
   FB.login(function(response) {
     if (response.authResponse) {
       // Usuário fez o login e autorizou o aplicativo
       estaConectado();
     } else {
       // Usuário cancelou o login ou algo deu errado
       console.log('Login cancelado ou ocorreu um erro.');
     }
   }, { scope: 'public_profile,email' }); // Permissões requeridas pelo aplicativo
 }
