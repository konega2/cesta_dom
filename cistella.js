addEventListener('DOMContentLoaded', () => {
    document.querySelector("#afegir").addEventListener("click", function(){
    document.querySelector("#taula tbody").insertAdjacentHTML(
      "beforeend",
      "<tr> <td>" +
        document.querySelector("#desc").value +
        "</td><td>" +
        document.querySelector("#preu").value +
        "</td><td>" +
        document.querySelector("#quantitat").value +
        "</td><td>" +
        (document.querySelector("#preu").value * document.querySelector("#quantitat").value) +
        "</td> </tr>"
    );
});
});