// Paper 2 flashcard rows: [topic code, front, back].
export const P2_CARDS = [
  // 2.1.1 Computational thinking
  [
    "2.1.1",
    "What is abstraction in computational thinking?",
    "Removing unnecessary detail and keeping only the information needed to solve a problem. It makes a complex problem simpler to model. Example: a tube map shows stations and lines but not exact distances or street layouts.",
  ],
  [
    "2.1.1",
    "What is decomposition?",
    "Breaking a large problem into smaller sub-problems that are easier to solve, design, test and debug separately. The solutions are then combined. Example: splitting an app into login, quiz, score storage and settings.",
  ],
  [
    "2.1.1",
    "What is algorithmic thinking?",
    "Working out the precise, ordered steps (rules) needed to solve a problem, so the solution can be written as an algorithm and checked. It includes deciding what happens at each step and in what order.",
  ],

  // 2.1.2 Designing, creating and refining algorithms
  [
    "2.1.2",
    "How do you identify the inputs, processes and outputs for a problem?",
    "Inputs: the data that goes into the system (for example, the marks entered).\nProcesses: what is done with the data (for example, add the marks and divide by the count).\nOutputs: the result or action that comes out (for example, display the average).",
  ],
  [
    "2.1.2",
    "What is a structure diagram?",
    "A top-down chart that shows how a problem is broken into sub-problems (modules) and how those break down further. Boxes at each level connect by lines to show the hierarchy. It helps plan decomposition before coding.",
  ],
  [
    "2.1.2",
    "What is pseudocode?",
    "A way of writing an algorithm in structured, English-like code that is not tied to any real programming language. It uses indentation, keywords such as IF, WHILE and FOR, and precise steps so a programmer can turn it into real code.",
  ],
  [
    "2.1.2",
    "Match each flowchart symbol to its purpose: oval, parallelogram, rectangle, diamond, rectangle with double side lines.",
    "Oval (terminal): start or stop.\nParallelogram (input/output): input or output.\nRectangle (process): a process or calculation.\nDiamond (decision): a yes/no question, with two output arrows.\nRectangle with double side lines: a subprogram (predefined process).\nArrows (lines) show the direction of flow.",
  ],
  [
    "2.1.2",
    "What is the difference between a syntax error and a logic error?",
    "A syntax error breaks the grammar rules of the language (for example a missing bracket, misspelled keyword or missing colon). The translator reports it and the program will not run.\nA logic error is a mistake in the algorithm's meaning (for example using + instead of −, or the wrong condition). The program runs but produces the wrong result. Trace tables and testing help find logic errors.",
  ],
  [
    "2.1.2",
    "What is a trace table and how do you use one?",
    "A table used to dry-run an algorithm by hand. Each row is one step or line of code, and each column is a variable, a condition or the output. After each step you write the current values, so you can check the output or find where a logic error occurs.",
  ],
  [
    "2.1.2",
    "What is nesting in an algorithm?",
    "Placing one control structure inside another. For example, an IF inside a FOR loop (check every item in a list) or a loop inside another loop (each row and each column of a table). Indentation shows which structure is inside which.",
  ],
  [
    "2.1.2",
    "How can an algorithm be refined?",
    "After checking it with test data and a trace table, improve it: fix logic errors, remove repeated or unnecessary steps, add input validation, replace repeated code with subprograms, use meaningful names and comments, and make it easier to read and maintain.",
  ],
  // 2.1.3 Searching and sorting algorithms
  [
    "2.1.3",
    "How does a linear search work? When is it a good choice?",
    "Start at the first item and check each item one at a time until the target is found or the end of the list is reached. It works on unsorted or sorted data and is simple, but slow on large lists. Good for small lists or unsorted data.",
  ],
  [
    "2.1.3",
    "How does a binary search work? What must be true first?",
    "The list must be sorted. Check the middle item. If it is the target, stop. If the target is smaller, discard the upper half; if larger, discard the lower half. Repeat on the remaining half until found or no items remain. It is much faster than a linear search on large lists because it halves the search space each time.",
  ],
  [
    "2.1.3",
    "How does a bubble sort work?",
    "Compare each pair of adjacent items in turn and swap them if they are in the wrong order. Repeat passes through the list until a pass makes no swaps. After each pass the next largest item has 'bubbled' to the end. It is simple and good for small or nearly sorted lists, but slow for large lists because it makes many comparisons and swaps.",
  ],
  [
    "2.1.3",
    "How does a merge sort work?",
    "Split the list in half repeatedly until each part has one item. Then merge pairs of sorted lists back together by repeatedly taking the smaller front item, until one sorted list remains. It is very efficient on large lists, but uses extra memory for the split lists and is more complex to write.",
  ],
  [
    "2.1.3",
    "How does an insertion sort work?",
    "Treat the first item as a sorted list. Take the next item and insert it into the correct position among the sorted items, shifting larger items one place to the right. Repeat for every remaining item. It is fast for small or nearly sorted lists, but slow for large or reverse-sorted lists.",
  ],

  // 2.2.1 Programming fundamentals
  [
    "2.2.1",
    "What is the difference between a variable and a constant?",
    "A variable is a named store whose value can change while the program runs (for example `score`). A constant is a named value that is set once and cannot be changed while the program runs (for example `PI = 3.142` or `MAX_USERS = 30`). Constants prevent accidental changes and make code easier to read.",
  ],
  [
    "2.2.1",
    "What are assignment, input and output?",
    "Assignment stores a value in a variable, for example `total = 0` or `score = score + 10`.\nInput gets data into the program from the user or another source, for example `name = input(\"Enter your name\")`.\nOutput displays or sends data out of the program, for example `print(total)`.",
  ],
  [
    "2.2.1",
    "List the common arithmetic operators and what MOD, DIV and ^ do.",
    "+ add, − subtract, * multiply, / divide (gives a real result).\nMOD gives the remainder after division: 17 MOD 5 = 2.\nDIV gives the whole-number quotient: 17 DIV 5 = 3.\n^ raises to a power: 2 ^ 3 = 8.",
  ],
  [
    "2.2.1",
    "List the common comparison and Boolean operators.",
    "Comparison (relational) operators: == equal to, != not equal to, < less than, <= less than or equal to, > greater than, >= greater than or equal to. They give True or False.\nBoolean operators: AND (True only if both are True), OR (True if at least one is True), NOT (reverses True and False).",
  ],
  [
    "2.2.1",
    "What are sequence, selection and iteration?",
    "Sequence: instructions run one after another, in order.\nSelection: the program chooses between paths using a condition (IF…ELSE or SWITCH/CASE).\nIteration: the program repeats instructions, either a count-controlled loop (FOR) or a condition-controlled loop (WHILE or DO…UNTIL). These three constructs control the flow of a program.",
  ],
  [
    "2.2.1",
    "What is the difference between count-controlled and condition-controlled iteration?",
    "A count-controlled loop (FOR) repeats a known number of times, for example `FOR i = 1 TO 10`. A condition-controlled loop repeats until a condition changes: a WHILE loop checks first and may run zero times; a DO…UNTIL loop runs at least once and stops when the condition becomes True.",
  ],
  [
    "2.2.1",
    "Give an example of sequence, selection and iteration in one program.",
    "Sequence: `total = 0` then `count = input(...)`.\nSelection: `IF count > 0 THEN average = total / count ELSE print(\"No values\")`.\nIteration: `FOR i = 1 TO count` read a value and add it to total; `NEXT i`.\nEach construct controls when and how many times instructions run.",
  ],

  // 2.2.2 Data types
  [
    "2.2.2",
    "Describe the data types integer, real and Boolean.",
    "Integer: a whole number (positive, negative or zero), for example 7 or −42.\nReal (float): a number with a fractional or decimal part, for example 3.14 or −0.5.\nBoolean: one of two values, True or False, used for conditions and flags.",
  ],
  [
    "2.2.2",
    "Describe the data types character and string.",
    "Character (char): a single letter, digit or symbol, for example 'A' or '?'. Usually enclosed in single quotes.\nString: a sequence of characters treated as one item, for example \"Hello\" or a pupil's name. Usually enclosed in double quotes. A string can be empty.",
  ],
  [
    "2.2.2",
    "Which data type is best for: a pupil's age, a price, an answer to 'are you a member?', a grade letter and a surname?",
    "Age: integer (whole number of years).\nPrice: real (it can have pence / decimals).\nAre you a member?: Boolean (True or False).\nGrade letter: character (a single letter such as 'A').\nSurname: string (a sequence of characters).",
  ],
  [
    "2.2.2",
    "What is casting and why is it needed?",
    "Casting converts a value from one data type to another, for example `int(\"5\")` turns the string \"5\" into the integer 5, and `str(25)` turns the integer 25 into the string \"25\". Input is often received as a string, so it must be cast before doing arithmetic with it. Casting a real to an integer removes the fractional part.",
  ],
  // 2.2.3 Additional programming techniques
  [
    "2.2.3",
    "What basic string manipulation techniques should you know?",
    "Finding the length of a string (`len(name)`), getting one character at an index (`name[0]` is the first character), extracting a substring (a slice of characters), changing case (upper/lower), joining strings with concatenation (`+`) and comparing strings. Strings are usually indexed from 0.",
  ],
  [
    "2.2.3",
    "What does this string code output? `word = \"Computer\"` then `print(word[0] + word[5])`",
    "`Ct`. Index 0 is 'C' and index 5 is 't' (C=0, o=1, m=2, p=3, u=4, t=5, e=6, r=7). The + joins the two characters into the string \"Ct\".",
  ],
  [
    "2.2.3",
    "What are the basic file handling operations?",
    "Open: open a file in a mode (read, write or append) and associate it with a variable.\nRead: get data from the file (for example one line at a time).\nWrite: send data to the file.\nClose: close the file when finished. This flushes data to storage, frees the file and prevents corruption or the file being locked.",
  ],
  [
    "2.2.3",
    "What is a record and why is it useful?",
    "A record is a data structure that groups related fields about one item, and the fields can have different data types. Example: a Student record with `name` (string), `age` (integer) and `grade` (character). Fields are accessed by name, such as `student.name`. Records keep related data together, unlike an array which holds items of the same type accessed by index.",
  ],
  [
    "2.2.3",
    "What SQL command would find the names of students with a score of 50 or more in a table called Students?",
    "`SELECT Name FROM Students WHERE Score >= 50`\nSELECT chooses the columns to show, FROM chooses the table and WHERE filters the rows. Use `*` to show all columns, and AND/OR to combine conditions.",
  ],
  [
    "2.2.3",
    "What is the difference between a 1D array and a 2D array?",
    "A 1D array is a list of elements of the same data type, accessed by one index, for example `scores[3]` is the fourth score. A 2D array is a table or grid accessed by two indexes (row and column), for example `seats[2][4]`. Loops are used to process the elements. Indexing usually starts at 0.",
  ],
  [
    "2.2.3",
    "What is a subprogram, and what is the difference between a function and a procedure?",
    "A subprogram is a named block of code that can be called to do a task. A function returns a value; a procedure does not return a value. Parameters let you pass data in, and arguments are the actual values supplied when calling. Subprograms make code reusable, shorter, easier to test and debug, and they hide complexity (abstraction).",
  ],
  [
    "2.2.3",
    "How is a random number generated in a program?",
    "Call the language's built-in random function with lower and upper limits, for example `number = random(1, 6)` to simulate a dice roll. It returns a random integer between the limits inclusive. Random numbers are used in games, simulations and sampling. The random module or function must be available to the program.",
  ],

  // 2.3.1 Defensive design
  [
    "2.3.1",
    "What is defensive design?",
    "Writing a program so that it anticipates misuse, unexpected input and errors, and handles them safely instead of crashing or letting data be damaged. It includes input validation, authentication, planning for invalid data and writing maintainable code.",
  ],
  [
    "2.3.1",
    "What is authentication?",
    "Checking that a user really is who they claim to be before allowing access. Common methods are a username and password, multi-factor authentication (something you know plus something you have or are), biometrics such as fingerprints, and security questions. Authentication protects accounts and data from unauthorised access.",
  ],
  [
    "2.3.1",
    "What is input validation and what are the main validation checks?",
    "Checking that input is sensible and allowed before the program uses it. Checks include: range check (between min and max), length check (number of characters), type check (for example must be an integer), presence check (cannot be blank), format check (matches a pattern) and lookup check (must be in a list of allowed values). It does not prove the data is true; it rejects invalid data.",
  ],
  [
    "2.3.1",
    "How can a program be made maintainable?",
    "Use subprograms to break code into reusable, single-purpose blocks. Use meaningful naming conventions (descriptive names for variables and subprograms, same style such as camelCase or snake_case). Indent code so blocks and nesting are clear. Add comments to explain what sections do and why decisions were made. This makes code easier to read, test and change later.",
  ],

  // 2.3.2 Testing
  [
    "2.3.2",
    "What is the purpose of testing a program?",
    "To find errors and check that the program meets its requirements, works with valid data and rejects invalid data. Testing builds confidence and shows where refinement is needed. Testing can show that errors exist, but it cannot prove that a program has no errors at all.",
  ],
  [
    "2.3.2",
    "What is the difference between iterative and final (terminal) testing?",
    "Iterative testing happens throughout development: each part is tested as it is written, and tests are repeated after every change to catch and fix errors early. Final (terminal) testing happens at the end on the complete program, checking that the whole system meets the requirements before release.",
  ],
  [
    "2.3.2",
    "What are normal, boundary and invalid (erroneous) test data?",
    "Normal (typical) data is valid and in the middle of the expected range, for example age 15 when the range is 11–18.\nBoundary data is on the edge of the range, for example 11 and 18, and just outside it, 10 and 19.\nInvalid (erroneous) data breaks the rules and should be rejected, for example −5, 0, 25 or \"abc\" for age.",
  ],
  [
    "2.3.2",
    "A program asks for a test score from 0 to 100. Choose normal, boundary and invalid test data and say what should happen.",
    "Normal: 50 — accepted.\nBoundary: 0 and 100 — accepted; −1 and 101 — rejected.\nInvalid: 75.5 (unless reals allowed), \"seventy\" and a blank input — rejected with a helpful error message.\nUsing all three types checks the normal path, the edges and the error handling.",
  ],
  [
    "2.3.2",
    "How do testing and trace tables lead to refining an algorithm?",
    "Run the algorithm with normal, boundary and invalid data. If the output is wrong, use a trace table to follow each variable step by step and find the logic error. Fix the code, then retest it. Refinement can also remove unnecessary steps, add validation and make the code clearer.",
  ],
  // 2.4.1 Boolean logic
  [
    "2.4.1",
    "What does the AND gate or operator do?",
    "AND gives True (1) only when both inputs are True (1). If either input is 0, the output is 0. Truth table for A AND B: 00→0, 01→0, 10→0, 11→1. Its diagram is a D-shaped gate.",
  ],
  [
    "2.4.1",
    "What does the OR gate or operator do?",
    "OR gives True (1) when at least one input is True (1). It gives 0 only when both inputs are 0. Truth table for A OR B: 00→0, 01→1, 10→1, 11→1. Its diagram is a curved, shield-shaped gate.",
  ],
  [
    "2.4.1",
    "What does the NOT gate or operator do?",
    "NOT takes one input and reverses it: 0 becomes 1 and 1 becomes 0. It is an inverter. Its diagram is a triangle with a small circle on the output.",
  ],
  [
    "2.4.1",
    "How do you build a truth table for a Boolean expression?",
    "1. Count the inputs and write every combination of 0s and 1s in columns (n inputs give 2ⁿ rows: 2 inputs = 4 rows, 3 inputs = 8 rows).\n2. Add a column for each part of the expression, working from the innermost brackets and NOT first.\n3. Fill in each intermediate column, then combine them for the final output.",
  ],
  [
    "2.4.1",
    "How do you read a logic diagram?",
    "Inputs enter from the left, follow the connecting lines and pass through gates from left to right. Each gate applies its operation (AND, OR, NOT) to the values on its inputs. The final gate's output is the result. Lines that split carry the same input value to more than one gate.",
  ],
  [
    "2.4.1",
    "What is the output of `Q = (A AND B) OR NOT C` when A = 1, B = 0 and C = 0?",
    "Q = 1.\n`A AND B` = 1 AND 0 = 0.\n`NOT C` = NOT 0 = 1.\nThen 0 OR 1 = 1.",
  ],

  // 2.5.1 Programming languages and translators
  [
    "2.5.1",
    "What is a high-level programming language? Give examples and advantages.",
    "A language that uses English-like words and structures, for example Python, Java, C# or JavaScript. One high-level instruction represents many machine instructions. It is easier for humans to read, write, debug and maintain, and it is portable across different hardware. It must be translated before the CPU can run it.",
  ],
  [
    "2.5.1",
    "What is a low-level programming language? Give examples.",
    "A language close to the computer's hardware. Machine code is binary instructions executed directly by the CPU. Assembly language uses short mnemonics (such as LDA or ADD) that map closely to machine code instructions. Low-level code gives direct control over hardware and memory and is hardware-specific, but it is difficult to read, write and debug and is not portable.",
  ],
  [
    "2.5.1",
    "What is the purpose of a translator?",
    "A translator converts source code written by a programmer into a form the computer can run. A compiler translates the whole program into machine code; an interpreter translates and executes it line by line. Without a translator, a high-level or assembly program cannot run on the CPU.",
  ],
  [
    "2.5.1",
    "What are the characteristics of a compiler?",
    "Translates the whole program at once into machine code and creates an executable file. All syntax errors are reported after compilation, and the program will not be produced until they are fixed. The executable runs without the compiler or source code, and usually runs faster than interpreted code. After changing the source, it must be compiled again. Executables are platform-specific.",
  ],
  [
    "2.5.1",
    "What are the characteristics of an interpreter?",
    "Translates and executes the program one instruction (or line) at a time. It stops as soon as it reaches an error, which makes debugging easier. It does not produce a standalone executable, so source code and the interpreter are needed every time. Execution is usually slower than compiled code, but it is useful while developing and for learning.",
  ],

  // 2.5.2 Integrated Development Environments
  [
    "2.5.2",
    "What is an Integrated Development Environment (IDE)?",
    "A single piece of software that gives a programmer the tools needed to write, test and debug programs. It usually combines an editor, error diagnostics tools, a run-time environment and a translator, plus project and file management.",
  ],
  [
    "2.5.2",
    "What tools and facilities are commonly found in an IDE?",
    "Editor: code editing with syntax highlighting, auto-indent and autocomplete.\nError diagnostics / debugger: error messages, breakpoints, stepping through code and watching variable values.\nRun-time environment: runs the program inside the IDE so output can be seen.\nTranslator: a built-in compiler or interpreter to turn source code into a running program.\nAlso version control, project files and bookmarking in many IDEs.",
  ],
  [
    "2.5.2",
    "How does an IDE help a programmer?",
    "It keeps the editor, debugger, run-time environment and translator in one place, so code can be written, run and fixed quickly. Syntax highlighting and autocomplete reduce typing errors, and the debugger helps find logic errors by stepping through code. This makes development faster and programs more reliable.",
  ],
];
