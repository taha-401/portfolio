function corrigerQuiz() {
  var reponses = {
    q1: ["b", "c", "d"],
    q2: ["a"],
    q3: ["a", "c"],
    q4: ["a", "b", "c", "d"],
    q5: [],
    q6: ["b", "d"],
    q7: ["a", "d"],
    q8: ["a", "b", "d"],
    q9: ["a", "c"],
    q10: [],
    q11: ["a", "b", "c", "d"],
    q12: ["b"],
    q13: ["a", "b"],
    q14: [],
    q15: ["a", "b", "c", "d"]
  };

  var explications = {
    q1: "<code>p</code> contient l'adresse de <code>x</code>, pas sa valeur. <code>*p</code> suit cette adresse : c'est pourquoi il vaut 42 et pourquoi <code>*p = 7;</code> modifie <code>x</code>. ",
    q2: "<code>a[2]</code> s'écrit aussi <code>*(a + 2)</code> (et même <code>2[a]</code>). <code>*(a + 3)</code> vaut 40, <code>a + 2</code> est une adresse, et <code>a[4]</code> sort du tableau.",
    q3: "Un <code>new[]</code> se libère avec <code>delete[]</code>, jamais avec <code>delete</code>. L'oublier fait fuir la mémoire, et libérer deux fois est un comportement indéfini.",
    q4: "Les quatre sont vraies. Un pointeur intelligent libère la ressource dans son destructeur : <code>unique_ptr</code> a un seul propriétaire, <code>shared_ptr</code> compte ses propriétaires. Le C n'a pas de destructeur, donc pas de smart pointer. On peut en imiter un avec une structure contenant un compteur et des fonctions <code>retain()</code>/<code>release()</code>, ou avec <code>__attribute__((cleanup))</code> de GCC et Clang (une extension, pas du C standard).",
    q5: "Les quatre sont fausses. Un <code>unique_ptr</code> ne se copie pas : <code>auto q = p;</code> ne compile pas, on écrit <code>std::move(p)</code>. Il libère l'objet tout seul à la fin du bloc, même pendant une exception, sans <code>delete</code> ni <code>reset()</code>. ",
    q6: "<code>IShape</code> contient une fonction virtuelle pure, donc on ne peut pas l'instancier. <code>= 0</code> veut dire « pas d'implémentation ici ». Un <code>IShape*</code> peut désigner un <code>Circle</code>, et le destructeur virtuel garantit une suppression correcte. <code>IDirect3DDevice9</code> est une interface de ce genre.",
    q7: "Win32 est l'ensemble des fonctions, types et messages de Windows, écrits en C. Un <code>HWND</code> est un handle, un numéro qui désigne une fenêtre : on le rend à l'API (<code>DestroyWindow()</code>...) au lieu de le libérer. Le nom « Win32 » est resté en 64 bits.",
    q8: "<code>AddRef()</code> ajoute 1, <code>Release()</code> retire 1, et l'objet est détruit quand le compteur tombe à 0 (et non à 1). <code>ComPtr</code> appelle <code>Release()</code> à ta place, comme <code>unique_ptr</code> appelle <code>delete</code>. ",
    q9: "COM (Component Object Model) est un standard de Windows, pas un langage. On n'utilise un objet que par ses interfaces, comme <code>IDirect3DDevice9</code>, et on ne fait jamais <code>delete</code> : on appelle <code>Release()</code>. ",
    q10: "Les quatre sont fausses. <code>S_OK</code> vaut 0 et est un succès, les erreurs sont négatives. <code>S_FALSE</code> vaut 1 et reste un succès, donc <code>== 0</code> ne suffit pas.",
    q11: "Les quatre sont vraies. <code>GetMessage()</code> bloque tant qu'il n'y a rien, ce qui est bien pour un éditeur mais pas pour un jeu. <code>PeekMessage()</code> rend la main tout de suite : on dessine quand la file est vide.",
    q12: "DirectX est une famille d'API de Windows (graphismes, son, entrées). Direct3D est la partie qui dessine avec le GPU. DirectX 9 date de 2002 : il existe DirectX 10, 11 et 12 depuis.",
    q13: "On crée <code>IDirect3D9</code>, puis le périphérique avec <code>CreateDevice()</code>. Une image suit l'ordre <code>Clear()</code>, <code>BeginScene()</code>, dessin, <code>EndScene()</code>, <code>Present()</code>. Après un Alt+Tab, <code>Reset()</code> échoue tant que le périphérique est perdu.",
    q14: "Les quatre sont fausses. C'est un pixel shader : il s'exécute sur le GPU une fois par pixel et lit une couleur dans la texture avec <code>tex2D()</code>. Le HLSL est compilé en bytecode avant d'être donné au GPU, et aucun shader ne crée de sommets.",
    q15: "Les quatre sont vraies. DirectX 9 (2002) a apporté le HLSL et les shaders programmables (Shader Model 2.0 et 3.0) à la place du pipeline fixe. Il lui manque les shaders de géométrie et le modèle unifié (DirectX 10, 2006), les compute shaders, la tessellation et le multithreading (DirectX 11, 2009), puis le contrôle explicite du GPU et le ray tracing (DirectX 12, 2015)."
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