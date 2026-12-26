function corrigerQuiz() {
  var reponses = {
    q1: ["a", "b", "c"],
    q2: ["a", "b"],
    q3: ["a", "b", "c"],
    q4: ["a", "b", "c"],
    q5: ["a", "b"],
    q6: ["a", "b", "c", "d"],
    q7: ["a", "c"],
    q8: ["a", "c", "d"],
    q9: ["a", "b", "d"],
    q10: ["a", "b"],
    q11: [],
    q12: ["a", "b"],
    q13: ["a", "b", "c"],
    q14: ["a", "b"],
    q15: ["a", "b", "c", "d"]
  };

  var explications = {
    q1: "Un pointeur est une variable qui contient une adresse. <code>&amp;</code> prend l'adresse d'une variable, <code>*</code> suit l'adresse pour lire la valeur. Lire à travers <code>NULL</code> plante le programme. À retenir : pointeur = adresse.",
    q2: "<code>a[2]</code> est une écriture abrégée de <code>*(a + 2)</code>. <code>*(a + 3)</code> vaut 40, et <code>a + 2</code> est une adresse, pas une valeur. À retenir : ajouter 1 à un pointeur avance d'un élément.",
    q3: "Chaque <code>new</code> a son <code>delete</code>, chaque <code>new[]</code> son <code>delete[]</code>. Oublier la libération fait fuir la mémoire, la libérer deux fois est un comportement indéfini. À retenir : c'est à toi de libérer, et c'est facile à oublier.",
    q4: "Un pointeur intelligent libère la ressource dans son destructeur. <code>unique_ptr</code> a un propriétaire, <code>shared_ptr</code> compte ses propriétaires. Le C n'en a pas : il n'a pas de destructeur. On peut en imiter un avec une structure contenant un compteur et des fonctions <code>retain</code>/<code>release</code>, ou avec <code>__attribute__((cleanup))</code> de GCC et Clang, qui n'est pas du C standard. À retenir : un smart pointer automatise le <code>delete</code>.",
    q5: "Même pendant une exception, C++ appelle les destructeurs des objets locaux. C'est le RAII : une ressource est liée à la durée de vie d'un objet. Un <code>unique_ptr</code> ne se copie pas, il se déplace. À retenir : libérer dans le destructeur évite les oublis.",
    q6: "Les quatre sont vraies. Une interface est un contrat sans implémentation : le code utilise un pointeur de base et la classe dérivée fait le travail. <code>IDirect3DDevice9</code> est une interface de ce genre. À retenir : on programme contre l'interface, pas contre l'objet.",
    q7: "COM (Component Object Model) est un standard de Windows : un objet ne s'utilise que par ses interfaces, comme celles de la question précédente. Direct3D 9 en est un exemple. Ce n'est pas un langage, et on ne fait jamais <code>delete</code> sur un objet COM. À retenir : COM = interfaces + compteur de références.",
    q8: "<code>AddRef</code> ajoute 1, <code>Release</code> retire 1, et l'objet disparaît à 0. <code>ComPtr</code> appelle <code>Release</code> à ta place, comme <code>unique_ptr</code> appelle <code>delete</code>. À retenir : ne jamais oublier un <code>Release</code>, ou laisser <code>ComPtr</code> le faire.",
    q9: "<code>S_OK</code> est un succès. Les erreurs sont des valeurs négatives, comme <code>E_FAIL</code>. Teste toujours avec <code>SUCCEEDED</code> ou <code>FAILED</code>, car <code>S_FALSE</code> vaut 1 et reste un succès. À retenir : ne teste jamais un <code>HRESULT</code> avec <code>== 0</code>.",
    q10: "Win32 est l'ensemble des fonctions, types et messages de Windows, écrits en C. Un <code>HWND</code> est un handle, un numéro qui désigne une fenêtre : on le passe à l'API (<code>DestroyWindow</code>...) sans jamais le libérer. Le nom « Win32 » est resté en 64 bits. À retenir : Direct3D a besoin d'un <code>HWND</code>.",
    q11: "Les quatre sont fausses. <code>GetMessage</code> attend un message, <code>PeekMessage</code> rend la main tout de suite : c'est lui qui permet de dessiner dans une boucle de jeu. <code>DefWindowProc</code> traite les messages qu'on ne gère pas, et <code>WM_DESTROY</code> appelle <code>PostQuitMessage</code>. À retenir : un jeu utilise <code>PeekMessage</code>.",
    q12: "DirectX est une famille d'API de Windows (graphismes, son, entrées). Direct3D est la partie qui dessine avec le GPU. Ce n'est pas un langage, et DirectX 9 date de 2002 : il en existe de bien plus récentes. À retenir : DirectX est une boîte à outils, Direct3D l'outil de dessin.",
    q13: "On crée <code>IDirect3D9</code>, puis le périphérique avec <code>CreateDevice</code>. Une image suit l'ordre : <code>Clear</code>, <code>BeginScene</code>, dessin, <code>EndScene</code>, <code>Present</code>. Après un Alt+Tab, <code>Reset</code> échoue tant que le périphérique est perdu. À retenir : on dessine dans le back buffer caché et <code>Present</code> le montre.",
    q14: "Un shader est un petit programme que le GPU exécute. Le vertex shader traite chaque sommet, le pixel shader chaque pixel et sa couleur. En Direct3D 9 on l'écrit en HLSL. Aucun shader ne crée de sommets. À retenir : vertex = où, pixel = quelle couleur.",
    q15: "Les quatre sont vraies. Les constantes sont le canal du CPU vers le GPU : caméra, temps, couleur... Le CPU peut les changer entre deux appels de dessin sans recompiler. À retenir : le shader reste le même, seules les constantes changent."
  };

  var score = 0;
  const nombreQuestions = 15;

  for (var key in reponses) {
    var attendues = reponses[key];
    var coches = [];

  var inputs = document.querySelectorAll(
    'input[name="' + key + '"]:checked, input[name="' + key + '[]"]:checked'
  );
  
  for (var i = 0; i < inputs.length; i++) {
    coches.push(inputs[i].value.toLowerCase());
  }

  var toDisable = document.querySelectorAll('input[name="' + key + '"], input[name="' + key + '[]"]');

  for (var i = 0; i < toDisable.length; i++) {
    toDisable[i].disabled = true;
  }

  var estCorrect = coches.length === attendues.length;
  if (estCorrect) {
    for (var i = 0; i < attendues.length; i++) {
      var trouvee = false;
      for (var j = 0; j < coches.length; j++) {
        if (coches[j] === attendues[i].toLowerCase()) {
          trouvee = true;
          break;
        }
      }
      if (!trouvee) {
        estCorrect = false;
        break;
      }
    }
  }

  if (estCorrect) {
    score++;
  }

  var texteAttendu = "";
  for (var k = 0; k < attendues.length; k++) {
    if (k > 0) {
      texteAttendu += ", ";
    }
    texteAttendu += attendues[k].toUpperCase();
  }
  if (texteAttendu === "") {
    texteAttendu = "Aucune";
  }

  var cible = document.getElementById("ans-" + key);
  cible.style.border = "1px solid " + (estCorrect ? "rgba(0, 128, 0, 1)" : "rgba(255,0,0, 1)");
  cible.style.borderRadius = "10px";
  cible.style.backgroundColor = (estCorrect ? "rgba(0, 255, 0, 0.2)" : "rgba(255,0,0, 0.2)");
  cible.style.padding = "1em";
  if (cible) {
    cible.innerHTML =
      (estCorrect ? "<h2 style='color: green;'>Correct" : "<h2 style='color: red;'>Incorrect") +"</h2>" +
      "<p>"  + "Bonnes réponses : " + texteAttendu + "</p>" +
      "<p>" + explications[key] + "</p>";
    }
  }
  document.querySelector(".note-final").innerHTML =
    "<h1>Note : " + score + " / " + nombreQuestions + "</h1>";
}

function envoyerMessage(event) {
  event.preventDefault();
  var nom = document.getElementById("nom").value;
  var email = document.getElementById("email").value;
  var sujet = document.getElementById("sujet").value;
  var message = document.getElementById("message").value;

  var mailto = "mailto:tahafourati11edu@gmail.com"
    + "?subject=" + encodeURIComponent(sujet)
    + "&body=" + encodeURIComponent("Nom: " + nom + "\nEmail: " + email + "\n\n" + message);

  window.location.href = mailto;
}