Block Blast sound replacement

Files:
- sounds/sound7_twitch_alert.mp3 = Sound 7 (Twitch alert), for a line blast
- sounds/sound22_omg.mp3 = Sound 22 (Omg...), for Game Over
- replace_sound_functions.js = code to replace the two existing functions

How to use:
1. Put the "sounds" folder beside your game's index.html.
2. Open index.html and find the existing function named soundTwitchAlert().
3. Replace that whole function AND the existing soundOmgMemeGameOver() function with the code in replace_sound_functions.js.
4. Save and upload index.html plus the sounds folder to your GitHub Pages game repository.
5. Keep the existing calls to soundTwitchAlert() and soundOmgMemeGameOver() in the game code. Do not add the old synthesized tones or extra speech call.
