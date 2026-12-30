// Mermaid.js Flowchart Code for Highest Branch Profit Evaluator

const mermaidDiagram = `
flowchart TD
    Start([Start]) --> Declare["Declare Integer num1, num2, num3, maxProfit, state = 0<br>Declare String bran = 'Mukalla '"]
    Declare --> Print1[/"Display 'Enter the profit of the Mukalla branch:'"/]
    Print1 --> Input1[/"Input num1"/]
    Input1 --> Print2[/"Display 'Enter the profit of the Fouah branch:'"/]
    Print2 --> Input2[/"Input num2"/]
    Input2 --> Print3[/"Display 'Enter the profit of the Boaish branch:'"/]
    Print3 --> Input3[/"Input num3"/]
    Input3 --> SetMax1["Set maxProfit = num1"]
    
    SetMax1 --> CheckNum2{"maxProfit <= num2?"}
    
    CheckNum2 -- Yes --> EqualNum2{"maxProfit == num2?"}
    EqualNum2 -- Yes --> State1["state = state + 1<br>bran = bran + 'and Fouah '"]
    EqualNum2 -- No --> SetMaxFouah["Set maxProfit = num2<br>bran = 'Fouah '"]
    
    CheckNum2 -- No --> CheckNum3{"maxProfit <= num3?"}
    State1 --> CheckNum3
    SetMaxFouah --> CheckNum3
    
    CheckNum3 -- Yes --> EqualNum3{"maxProfit == num3?"}
    EqualNum3 -- Yes --> State2["state = state + 1<br>bran = bran + 'and Boaish '"]
    EqualNum3 -- No --> SetMaxBoaish["Set maxProfit = num3<br>bran = 'Boaish '<br>state = 0"]
    
    CheckNum3 -- No --> SelectState{"Select state"}
    State2 --> SelectState
    SetMaxBoaish --> SelectState
    
    SelectState -- Case 0 --> Out0[/"Display 'The max branch is:'<br>Display bran, '(', maxProfit, '$)'"/]
    SelectState -- Case 1 --> Out1[/"Display 'The max branchs are:'<br>Display bran, '(', maxProfit, '$)'"/]
    SelectState -- Case 2 --> Out2[/"Display 'All branchs are equil (', maxProfit, '$)'"/]
    
    Out0 --> End([End])
    Out1 --> End([End])
    Out2 --> End([End])
`;

console.log(mermaidDiagram);
