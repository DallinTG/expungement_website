class question_data{
    constructor(question, ansers, trigers){
        this.question   = question
        this.ansers     = ansers
        this.trigers    = trigers
    }
}
const E_qs = Object.freeze({
    non:        0,
    q_waffles:    1,
    q_pancakes:   2,
    q_like_food:  3,
    a_food_bad: 4,
    q_waffles_v_pancakes: 5,
    a_like_waffles: 6,
    a_hate_waffles: 7,
    a_indecisive: 8,
    a_like_pancakes: 9,
    a_hate_pancakes: 10,
});

const q_waffles = new question_data(
    "Do You Like Waffles",
    ["yes","no","kinda"],
    [E_qs.a_like_waffles,E_qs.a_hate_waffles,E_qs.a_indecisive]
);
const q_pancakes = new question_data(
    "Do You Like Pancakes",
    ["yes","no","kinda",],
    [E_qs.a_like_pancakes,E_qs.a_hate_pancakes,E_qs.a_indecisive]
);
const q_like_food = new question_data(
    "Do you like food",
    ["yes","no",],
    [E_qs.q_waffles_v_pancakes,E_qs.a_food_bad]
);
const a_food_bad = new question_data(
    "WOW you are wired",
    ["restart",],
    [E_qs.q_like_food]
);
const q_waffles_v_pancakes = new question_data(
    "Which is better Pancakes or Waffles",
    ["waffles","pancakes",],
    [E_qs.q_waffles,E_qs.q_pancakes]
);
const a_like_waffles = new question_data(
    "Congrats you like waffles",
    ["restart",],
    [E_qs.q_like_food]
);
const a_hate_waffles = new question_data(
    "Congrats you hate waffles",
    ["restart",],
    [E_qs.q_like_food]
);
const a_indecisive = new question_data(
    "WOW You are indecisive",
    ["restart",],
    [E_qs.q_like_food]
);
const a_like_pancakes = new question_data(
    "Congrats you like pancakes",
    ["restart",],
    [E_qs.q_like_food]
);
const a_hate_pancakes = new question_data(
    "Congrats you hate pancakes",
    ["restart",],
    [E_qs.q_like_food]
);
const quest = [
    undefined,
    q_waffles,
    q_pancakes,
    q_like_food,
    a_food_bad,
    q_waffles_v_pancakes,
    a_like_waffles,
    a_hate_waffles,
    a_indecisive,
    a_like_pancakes,
    a_hate_pancakes,
]


const quest_question_template = document.createElement("div");
quest_question_template.classList.add("flex");
quest_question_template.innerHTML = `
    <span id = "question"></span>
`
const quest_ansers_template = document.createElement("button");
quest_ansers_template.classList.add("flex", "tp1");
quest_ansers_template.innerHTML = `
    <span id = "ansers"></span>
`
function change_content(el,new_content) {
    if (new_content !== undefined) {
        // el.innerText = new_content.question;
        el.innerHTML = ""
        const temp_question = quest_question_template.cloneNode(true)
        el.append(temp_question)
        el.append(document.createElement("hr"))
        temp_question.querySelector("#question").innerText = new_content.question
        let index = 0
        new_content.ansers.forEach(anser => {
            const temp_anser = quest_ansers_template.cloneNode(true)
            el.append(temp_anser)
            temp_anser.querySelector("#ansers").innerText = anser
            let temp_index = index
            temp_anser.addEventListener("click",temp => {
                change_content(exp_quest,quest[new_content.trigers[temp_index]] )
            })
            index +=1
        });
    }else{
        console.log("bad change_content call");
        
    }
}
const exp_quest = document.getElementById("exp_questionnaire")
change_content(exp_quest,quest[E_qs.q_like_food] )
const obj = JSON.parse(`[
    "name" : "q3"
    "qwest" : "Congrats you hate pancakes",
    "ansers" : ["restart",],
    "task" : [q1],


    {"name":"q1", "qestion":Do you like food, "nextqestion":[q1,q2,q3]},
    {"name":"q2", "age":32, "city":"millvill"}]`);
console.log(obj[0])
