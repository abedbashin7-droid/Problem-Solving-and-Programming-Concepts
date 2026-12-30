# Self-Exercise: Highest Branch Profit Evaluator

## 1. Problem Description
A company wants a program to evaluate and identify which of its three branches (**Mukalla**, **Fouah**, and **Boaish**) achieved the highest profit. The program accepts the profit of each branch, compares them, tracks ties/equalities, and displays the branch name(s) along with the maximum profit value.

---

## 2. Problem Analysis & Thinking Steps
1. **Inputs & Data Types**:
   - Three integer inputs representing profits for the branches: `num1` (Mukalla), `num2` (Fouah), and `num3` (Boaish).
2. **Variable Tracking**:
   - `maxProfit`: Keeps track of the maximum profit value found so far (initialized to `num1`).
   - `bran` (String): Tracks the string name(s) of the branch(es) with the maximum profit (initialized to `"Mukalla "`).
   - `state` (Integer): A counter tracking equal max profits (0 = single max branch, 1 = two equal max branches, 2 = all three branches equal).
3. **Comparing & Tie-Handling Logic**:
   - **Evaluate Fouah (`num2`)**: Compare `maxProfit` with `num2`.
     - If `maxProfit == num2`: Increment `state` by 1 and concatenate `"and Fouah "` to `bran`.
     - Else if `num2 > maxProfit`: Set `maxProfit = num2`, reset `bran = "Fouah "`.
   - **Evaluate Boaish (`num3`)**: Compare `maxProfit` with `num3`.
     - If `maxProfit == num3`: Increment `state` by 1 and concatenate `"and Boaish "` to `bran`.
     - Else if `num3 > maxProfit`: Set `maxProfit = num3`, set `bran = "Boaish "`, and reset `state = 0`.
4. **Output Selection (`Select Case`)**:
   - `case 0`: Display single maximum branch -> `"The max branch is: [bran] ([maxProfit]$)"`.
   - `case 1`: Display multiple equal maximum branches -> `"The max branchs are: [bran] ([maxProfit]$)"`.
   - `case 2`: Display all equal branches -> `"All branchs are equil ([maxProfit]$)"`.

---

## 3. Pseudocode
```text
Step 1: Start
Step 2: Declare Integer num1, num2, num3, maxProfit, state = 0
Step 3: Declare String bran = "Mukalla "
Step 4: Display "Enter the profit of the Mukalla branch: "
Step 5: Input num1
Step 6: Display "Enter the profit of the Fouah branch: "
Step 7: Input num2
Step 8: Display "Enter the profit of the Boaish branch: "
Step 9: Input num3
Step 10: Set maxProfit = num1
Step 11: If maxProfit <= num2 Then
             If maxProfit == num2 Then
                 state = state + 1
                 bran = bran + "and Fouah "
             Else
                 Set maxProfit = num2
                 bran = "Fouah "
             End If
         End If
Step 12: If maxProfit <= num3 Then
             If maxProfit == num3 Then
                 state = state + 1
                 bran = bran + "and Boaish "
             Else
                 Set maxProfit = num3
                 bran = "Boaish "
                 state = 0
             End If
         End If
Step 13: Select state
             case 0:
                 Display "The max branch is:"
                 Display bran, "(", maxProfit, "$)"
             case 1:
                 Display "The max branchs are:"
                 Display bran, "(", maxProfit, "$)"
             case 2:
                 Display "All branchs are equil (", maxProfit, "$)"
         End Select
Step 14: End
```

---

## 4. Flowchart (Mermaid.js)
```mermaid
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
```
