    /* initialize jsPsych */
    var jsPsych = initJsPsych();

    /* create timeline */
    var timeline = [];

    /* define welcome message trial */
    var welcome_instructions = {
  type: jsPsychHtmlKeyboardResponse,
  stimulus: `
    
    <p>Welcome !</p>
    <p>In this experiment, a colored word will appear 
    in the screen.</p><p>For each word, you must press the colour the word is on the keyboard as fast as you can.</p>
    &nbsp;
    <p>E.g: For <span class="red">RED</span>, you must press <kbd>R</kbd> , for red.</p>
    <p>    If the displayed word is <span class="blue">RED</span>, you must press <kbd>B</kbd>, for blue. 
      </p>
      
    &nbsp;
    &nbsp;

    <p> <span class="red">R = Red</span> | <span class="blue">B = Blue</span> | 
      <span class="green">G = Green</span> | <span class="yellow">Y = Yellow</span> </p>
    &nbsp;
    <p> <strong> Ready ? Press any key to begin.</strong></p>
  `,
};
    // timeline.push(welcome_instructions);

    /* start the experiment */
    // jsPsych.run(timeline);

    jsPsych.run([{
      type: jsPsychHtmlKeyboardResponse,
      stimulus: '<span class="red">RED</span>',
      choices: ['r', 'b', 'g', 'y']
    }]);
 
