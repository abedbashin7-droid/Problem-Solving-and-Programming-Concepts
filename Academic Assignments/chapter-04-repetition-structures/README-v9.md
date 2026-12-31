# Self-Exercise: Diamond Pattern Generator Using Nested Loops

## 1. Problem Description
Design a program that accepts an integer `size` (representing the radius/height parameter) from the user and prints a symmetrical **diamond pattern** made of asterisks (`*`) and leading spaces (` `).

---

## 2. Problem Analysis & Thinking Steps
1. **Input & Grid Representation**:
   - The user inputs an integer `size` (or `N`).
   - We treat the output console as a 2D coordinate grid where rows and columns dictate symbol placement (`*` or space ` `).
2. **Deconstructing the Pattern (Upper & Lower Triangles)**:
   - To construct a symmetrical diamond easily, we split the logic into two parts:
     - **Upper Triangle** (including the middle widest row): Iterates `array` from `1` up to `size`.
     - **Lower Triangle**: Iterates `array` downwards from `size - 1` down to `1`.
3. **Upper Triangle Row Logic (`array = 1` to `size`)**:
   - **Leading Spaces**: For row `array`, print `size - array` spaces to align the stars centrally.
   - **Stars**: For row `array`, print `2 * array - 1` stars (yielding odd sequence 1, 3, 5, 7...).
   - **Row Termination**: Output a newline character after printing stars for the current row.
4. **Lower Triangle Row Logic (`array = size - 1` down to `1`)**:
   - **Leading Spaces**: For row `array`, print `size - array` spaces.
   - **Stars**: For row `array`, print `2 * array - 1` stars.
   - **Row Termination**: Output a newline character after printing stars for the current row.
5. **Nested Loop Mechanics**:
   - Outer `For` loops control row iteration (`array`).
   - Inner `For` loops control column printing (`column`) for spaces first, followed by stars.

---

## 3. Pseudocode
```text
Step 1: Start
Step 2: Declare Integer size, array, column
Step 3: Display "The size of the diamond that you want to draw: "
Step 4: Input size
Step 5: For array = 1 To size Step 1
            For column = 1 To (size - array) Step 1
                Display " "
            End For
            For column = 1 To (2 * array - 1) Step 1
                Display "*"
            End For
            Display Newline
        End For
Step 6: For array = (size - 1) To 1 Step -1
            For column = 1 To (size - array) Step 1
                Display " "
            End For
            For column = 1 To (2 * array - 1) Step 1
                Display "*"
            End For
            Display Newline
        End For
Step 7: End
```

---

## 4. Flowchart (Mermaid.js)
```mermaid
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
```
