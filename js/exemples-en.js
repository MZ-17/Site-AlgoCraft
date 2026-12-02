// ═══════════════════════════════════════════════════════════════════════
//  AlgoCraft — version anglaise des exemples du site
//
//  Les exemples (js/exemples.js) sont produits par l'application en français.
//  Quand le site passe en anglais, main.js leur applique ces remplacements :
//   • COMMENTAIRES : commentaires de l'algorithme, du code Python et du code Java ;
//   • TEXTES[i]    : textes affichés par l'exemple n° i (avec leurs guillemets) ;
//   • SORTIES[i]   : la sortie de la console correspondante ;
//   • TITRES[i]    : le titre de l'exemple dans la liste.
//  Seuls les commentaires et les textes changent : le programme reste identique.
// ═══════════════════════════════════════════════════════════════════════
window.EXEMPLES_EN = {
  TITRES: [
    "Average and grade",
    "Multiplication table",
    "Recursive factorial",
    "Bubble sort",
    "Binary search",
    "Fibonacci sequence",
    "Pass by value and in/out",
    "Towers of Hanoi (recursion)"
  ],

  // Remplacements appliqués aux commentaires (du plus long au plus court)
  COMMENTAIRES: [
    ["Exemple version 5 — PASSAGE DE PARAMÈTRES vu dans la MÉMOIRE", "Version 5 example — PARAMETER PASSING seen in MEMORY"],
    ["• Par valeur (mode par défaut) : la routine reçoit une COPIE. Elle peut", "• By value (default mode): the routine receives a COPY. It can"],
    ["la modifier, l'original de l'appelant ne bouge pas.", "change it, the caller's original stays the same."],
    ["• Par référence (E/S, ou S pour une sortie seule) : le paramètre est un", "• By reference (E/S, or S for output only): the parameter is"],
    ["AUTRE NOM de la variable de l'appelant. Tout changement est visible.", "ANOTHER NAME for the caller's variable. Every change is visible."],
    ["Division entière qui tronque vers zéro (comme en algorithmique et en C).", "Integer division truncating towards zero (as in algorithmics and in C)."],
    ["À essayer : Pas-à-pas (F10), onglet « Mémoire ». Chaque appel ajoute un", "Try it: Step by step (F10), “Memory” tab. Each call adds a"],
    ["cadre à la pile ; un paramètre par référence affiche une flèche « → x »", "frame to the stack; a by-reference parameter shows an arrow “→ x”"],
    ["vers l'original, un paramètre par valeur affiche « copie ».", "to the original, a by-value parameter shows “copy”."],
    ["Par valeur : v est une copie de l'argument", "By value: v is a copy of the argument"],
    ["Par référence : v désigne la variable de l'appelant", "By reference: v refers to the caller's variable"],
    ["ne change que la copie", "only changes the copy"],
    ["change la variable de l'appelant", "changes the caller's variable"],
    ["S (sortie) : la procédure DONNE une valeur, sans lire l'ancienne", "S (output): the procedure GIVES a value without reading the old one"],
    ["t est une copie : l'appelant garde son tableau", "t is a copy: the caller keeps its array"],
    ["toujours 5", "still 5"],
    ["Exemple version 5 — RÉCURSIVITÉ et ARBRE DES APPELS", "Version 5 example — RECURSION and CALL TREE"],
    ["Tours de Hanoï : déplacer n disques de la tour A vers la tour C, un seul", "Towers of Hanoi: move n disks from tower A to tower C, one"],
    ["disque à la fois, jamais un grand sur un petit. Idée récursive :", "disk at a time, never a large one on a small one. Recursive idea:"],
    ["1. déplacer les n-1 disques du haut sur la tour intermédiaire ;", "1. move the top n-1 disks to the middle tower;"],
    ["2. déplacer le grand disque ;", "2. move the large disk;"],
    ["3. reposer les n-1 disques dessus.", "3. put the n-1 disks back on top of it."],
    ["À essayer : Pas-à-pas (F10), onglet « Appels » : l'arbre montre chaque", "Try it: Step by step (F10), “Calls” tab: the tree shows each"],
    ["appel avec ses paramètres, et l'onglet « Mémoire » la pile d'appels.", "call with its parameters, and the “Memory” tab shows the call stack."],
    ["variable globale : nombre de déplacements", "global variable: number of moves"],
    ["cas de base : 0 disque, rien à faire", "base case: 0 disks, nothing to do"],
    ["Version fonction : renvoie le nombre de coups (2^n - 1) sans rien afficher", "Function version: returns the number of moves (2^n - 1) without printing anything"],
    ["Moyenne de n notes, avec mention", "Average of n marks, with a grade"],
    ["Fonction récursive : n! = n × (n - 1)!", "Recursive function: n! = n × (n - 1)!"],
    ["Affichage comme AlgoCraft : réels sans zéros inutiles (10 décimales au plus), Vrai / Faux", "Display like AlgoCraft: reals without useless zeros (10 decimals at most), Vrai / Faux"],
    ["Affiche une valeur comme AlgoCraft : Vrai/Faux, réels sans zéros inutiles.", "Displays a value like AlgoCraft: Vrai/Faux, reals without useless zeros."],
    ["Arrondi au plus proche, 0.5 étant arrondi en s'éloignant de zéro", "Rounds to the nearest, 0.5 being rounded away from zero"],
    ["Java ne passe pas les variables par référence : la nouvelle valeur de ", "Java does not pass variables by reference: the new value of "],
    [" est renvoyée", " is returned"],
    ["Paramètres modifiés : ", "Modified parameters: "],
    ["Paramètre modifié : ", "Modified parameter: "],
    ["(nouvelle valeur renvoyée à l'appelant)", "(new value returned to the caller)"]
  ],
  // « Traduit depuis l'algorithme « X » par AlgoCraft » et « Variables » : traités par main.js (expressions régulières)

  TEXTES: [
    [["\"Combien de notes ?\"", "\"How many marks?\""], ["\"Note \"", "\"Mark \""], ["\"Moyenne : \"", "\"Average: \""],
     ["\"Mention Très bien\"", "\"Grade: excellent\""], ["\"Mention Bien\"", "\"Grade: good\""], ["\"Admis\"", "\"Passed\""], ["\"Ajourné\"", "\"Failed\""]],
    [["\"Quelle table ?\"", "\"Which table?\""]],
    [["\"Entrez n :\"", "\"Enter n:\""]],
    [["\"Tableau trié :\"", "\"Sorted array:\""]],
    [["\"Valeur cherchée ?\"", "\"Value to find?\""], ["\" trouvé à l'indice \"", "\" found at index \""], ["\" absent du tableau\"", "\" not in the array\""]],
    [["\"Nombre de termes ?\"", "\"Number of terms?\""]],
    [["\"  dans Doubler, v = \"", "\"  in Doubler, v = \""], ["\"Après Doubler (par valeur)   : x = \"", "\"After Doubler (by value)     : x = \""],
     ["\"Après DoublerES (par E/S)    : x = \"", "\"After DoublerES (in/out)     : x = \""]],
    [["\"Coup \"", "\"Move \""], ["\" : disque \"", "\": disk \""], ["\" de \"", "\" from \""], ["\" vers \"", "\" to \""],
     ["\"Total : \"", "\"Total: \""], ["\" coups ; la formule donne \"", "\" moves; the formula gives \""]]
  ],

  SORTIES: [
    [["Combien de notes ?", "How many marks?"], [/^Note (\d+) :$/gm, "Mark $1 :"], ["Moyenne : ", "Average: "], ["Mention Bien", "Grade: good"]],
    [["Quelle table ?", "Which table?"]],
    [["Entrez n :", "Enter n:"]],
    [["Tableau trié :", "Sorted array:"]],
    [["Valeur cherchée ?", "Value to find?"], [" trouvé à l'indice ", " found at index "]],
    [["Nombre de termes ?", "Number of terms?"]],
    [["  dans Doubler, v = ", "  in Doubler, v = "], ["Après Doubler (par valeur)   : x = ", "After Doubler (by value)     : x = "],
     ["Après DoublerES (par E/S)    : x = ", "After DoublerES (in/out)     : x = "]],
    [[/^Coup (\d+) : disque (\d+) de (\w) vers (\w)$/gm, "Move $1: disk $2 from $3 to $4"], ["Total : 7 coups ; la formule donne 7", "Total: 7 moves; the formula gives 7"]]
  ]
};
