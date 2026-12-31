// Mermaid.js Flowchart Code for Diamond Pattern Generator

const mermaidDiagram = `
flowchart TD
    Start([Start]) --> Declare["Declare Integer size, array, column"]
    Declare --> Prompt[/"Display 'The size of the diamond that you want to draw:'"/]
    Prompt --> InputSize[/"Input size"/]
    
    InputSize --> InitUpper["Set array = 1"]
    InitUpper --> CondUpper{"array <= size?"}
    
    CondUpper -- Yes --> InitUpperSpace["Set column = 1"]
    InitUpperSpace --> CondUpperSpace{"column <= size - array?"}
    CondUpperSpace -- Yes --> PrintUpperSpace[/"Display space ' '"/]
    PrintUpperSpace --> IncUpperSpace["column = column + 1"]
    IncUpperSpace --> CondUpperSpace
    
    CondUpperSpace -- No --> InitUpperStar["Set column = 1"]
    InitUpperStar --> CondUpperStar{"column <= 2 * array - 1?"}
    CondUpperStar -- Yes --> PrintUpperStar[/"Display '*'"/]
    PrintUpperStar --> IncUpperStar["column = column + 1"]
    IncUpperStar --> CondUpperStar
    
    CondUpperStar -- No --> PrintUpperNL[/"Display Newline"/]
    PrintUpperNL --> IncUpperRow["array = array + 1"]
    IncUpperRow --> CondUpper
    
    CondUpper -- No --> InitLower["Set array = size - 1"]
    InitLower --> CondLower{"array >= 1?"}
    
    CondLower -- Yes --> InitLowerSpace["Set column = 1"]
    InitLowerSpace --> CondLowerSpace{"column <= size - array?"}
    CondLowerSpace -- Yes --> PrintLowerSpace[/"Display space ' '"/]
    PrintLowerSpace --> IncLowerSpace["column = column + 1"]
    IncLowerSpace --> CondLowerSpace
    
    CondLowerSpace -- No --> InitLowerStar["Set column = 1"]
    InitLowerStar --> CondLowerStar{"column <= 2 * array - 1?"}
    CondLowerStar -- Yes --> PrintLowerStar[/"Display '*'"/]
    PrintLowerStar --> IncLowerStar["column = column + 1"]
    IncLowerStar --> CondLowerStar
    
    CondLowerStar -- No --> PrintLowerNL[/"Display Newline"/]
    PrintLowerNL --> DecLowerRow["array = array - 1"]
    DecLowerRow --> CondLower
    
    CondLower -- No --> End([End])
`;

console.log(mermaidDiagram);
