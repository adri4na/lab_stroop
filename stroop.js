/* initialize jsPsych */
var jsPsych = initJsPsych({
  display_element: 'experiment'
});

/* create timeline */
var timeline = [];

/* define welcome message trial */
var welcome_instructions = {
  type: jsPsychHtmlKeyboardResponse,
  stimulus: ` 
    <p>Welcome !</p>
    <p>In this experiment, a coloured word will appear on the screen.</p>
    <p>For each word, you must press the initial of the colour the word is 
    on the keyboard as fast as you can.</p>
    &nbsp;
    <p>E.g: For <span class="red">RED</span>, you must press <kbd>R</kbd> , for red.</p>
    <p>    If the displayed word is <span class="blue">RED</span>, you must press <kbd>B</kbd>, for blue. 
      </p>
      
    &nbsp;
    &nbsp;
    <p> <strong> Ready ? Press any key to begin.</strong></p>
    &nbsp;
    
  `,
};

timeline.push(welcome_instructions);

/* mapping the 4 colours */
var colours = [
  { name: 'red', key: 'r' },
  { name: 'blue', key: 'b' },
  { name: 'green', key: 'g' },
  { name: 'yellow', key: 'y' }
];


/* start the experiment */
jsPsych.run(timeline);

 
