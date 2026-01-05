const endpoint = "http://web/widas/backend/SiteController.php";

$(function () {

   EvitarCache()
   
   $(".fileServicos").on("change", function () {
      var targetId = $(this).attr("id");
      var fileServicos = this.files[0];

      console.log(targetId);

      if (fileServicos) {
         var formData = new FormData();
         formData.append(targetId, fileServicos);

         $.ajax({
            url: endpoint,
            type: "POST",
            data: formData,
            processData: false,
            contentType: false,
            success: function (response) {
               console.log("Imagem enviada com sucesso! " + response);
               // Aqui você pode lidar com a resposta do servidor, se necessário

               let nomeImagem = targetId.replace("file", "imagem");

               // Se for a foto da capa é necessário recarregar a página
               // Caso contrário atualiza apenas a foto em questão
               nomeImagem.indexOf('Capa') !== -1
               ? location.reload(true)
               : $("#" + targetId.replace("file", "imagem")).attr(
                  "src",
                  "images/" + nomeImagem + ".png?" + new Date().getTime()
               );

            },
            error: function (error) {
               console.error("Erro no envio da imagem:", error);
            },
         });
      } else {
         console.error("Selecione uma imagem para enviar.");
      }
   });

   // $('.customLabel').on('click', function() {
   //    var targetId = $(this).data('target');
   //    $('#' + targetId).click();
   // });
});

const LandingPage = () => {};

const Editar = (element) => {
   const dados = {
      id: element.id,
      texto: element.textContent,
   };

   $.ajax({
      type: "PUT",
      url: endpoint,
      data: JSON.stringify(dados),
      contentType: "application/json",
      success: function (resposta) {
         console.log(resposta);
         LandingPage();
      },
      error: function (resposta) {
         alert("Houve um erro: " + resposta);
      },
   });
};

const EvitarCache = () => {
   // Usado para gerar links dinâmicos para imagens e CSS e assim evitar cache
   let imagens = document.querySelectorAll("img");
   let timestamp = Date.now(); // Gera um número de timestamp aleatório
   imagens.forEach(function (img) {
      let src = img.getAttribute("src");
      img.setAttribute("src", src + "?v=" + timestamp);
   });
};
