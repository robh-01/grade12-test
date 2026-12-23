const programs = [
  {
    title: "Hello World",
    problem: "Make the computer display a message.",
    notes: [
      ["main()", "The program starts here."],
      ["printf()", "Displays text on the screen."],
      ["return 0", "Ends the program successfully."]
    ],
    sample: "Hello World",
    change: "Change Hello World to your own name.",
    practice: "Write a program that prints a welcome message for your class.",
    code: String.raw`#include <stdio.h>

int main(void)
{
    printf("Hello World\n");

    return 0;
}`
  },
  {
    title: "Personal information",
    problem: "Print a name, class, and school on separate lines.",
    notes: [
      ["Semicolon (;)", "Ends each printf statement."],
      ["\\n and \\t", "Start a new line or insert a tab."],
      ["//", "Starts a comment that the compiler ignores."]
    ],
    sample: "Name:\tRam\nClass: 12\nSchool: ABC School",
    change: "Remove a semicolon, compile, then put it back.",
    practice: "Display your name, roll number, and favourite subject on separate lines.",
    code: String.raw`#include <stdio.h>

int main(void)
{
    // Print one detail per line.
    printf("Name:\tRam\n");
    printf("Class: 12\n");
    printf("School: ABC School\n");

    return 0;
}`
  },
  {
    title: "C as a calculator",
    problem: "Show the sum, difference, and product of two fixed numbers.",
    notes: [
      ["+, -, *", "Add, subtract, and multiply."],
      ["Expression", "C calculates 10 + 5 before printf displays the result."],
      ["%d", "Marks where an integer is printed."]
    ],
    sample: "Sum = 15\nDifference = 5\nProduct = 50",
    change: "Replace 10 and 5 with different numbers and predict the results.",
    practice: "Calculate and print the perimeter of a rectangle with sides 8 and 3.",
    code: String.raw`#include <stdio.h>

int main(void)
{
    printf("Sum = %d\n", 10 + 5);
    printf("Difference = %d\n", 10 - 5);
    printf("Product = %d\n", 10 * 5);

    return 0;
}`
  },
  {
    title: "Store and display an age",
    problem: "Store an age in a variable and use it in a sentence.",
    notes: [
      ["int", "Declares a variable that holds a whole number."],
      ["age", "The identifier, or name, of the variable."],
      ["= 18", "Gives age its starting value."]
    ],
    sample: "My age is 18",
    change: "Use your own age, then print age + 1 on a second line.",
    practice: "Store a roll number in a variable and display it in a sentence.",
    code: String.raw`#include <stdio.h>

int main(void)
{
    int age = 18;

    printf("My age is %d\n", age);

    return 0;
}`
  },
  {
    title: "Add two numbers from input",
    problem: "Enter two integers separated by a space, then display their sum.",
    notes: [
      ["scanf()", "Reads input. Each %d reads one integer."],
      ["&a and &b", "Tell scanf where to store the two numbers."],
      ["sum = a + b", "Adds the two values and stores the result in sum."]
    ],
    inputCheck: { call: 'scanf("%d %d", &a, &b)', expected: 2 },
    sample: "Enter two numbers: 7 8\nSum = 15",
    change: "Try a positive number and a negative number.",
    practice: "Read two integers and display their product.",
    code: String.raw`#include <stdio.h>

int main(void)
{
    int a, b, sum;

    printf("Enter two numbers: ");
    scanf("%d %d", &a, &b);

    sum = a + b;

    printf("Sum = %d\n", sum);

    return 0;
}`
  },
  {
    title: "Declare a constant with const",
    problem: "Store and display the number of days in a week as a fixed value.",
    notes: [
      ["const int", "Declares an integer whose value cannot be reassigned."],
      ["= 7", "Sets the value when the constant is declared."]
    ],
    sample: "Days in a week: 7",
    change: "Add daysPerWeek = 8; below the declaration, compile, then remove the line.",
    practice: "Use const int to store and display the number of months in a year.",
    code: String.raw`#include <stdio.h>

int main(void)
{
    const int daysPerWeek = 7;

    printf("Days in a week: %d\n", daysPerWeek);

    return 0;
}`
  },
  {
    title: "Store and display a float",
    problem: "Store a height in metres and display it with two decimal places.",
    notes: [
      ["float", "Declares a variable that can hold a number with a fractional part."],
      ["%.2f", "Prints a floating-point value with two digits after the decimal point."]
    ],
    sample: "Height: 1.75 m",
    change: "Change the starting value to 1.5. Predict how it will be displayed.",
    practice: "Store a temperature in a float and display it with one decimal place.",
    code: String.raw`#include <stdio.h>

int main(void)
{
    float height = 1.75;

    printf("Height: %.2f m\n", height);

    return 0;
}`
  },
  {
    title: "Find the area of a circle",
    problem: "Enter a radius, such as 5 or 2.5, and calculate the area using πr².",
    notes: [
      ["float", "Holds a number that can have a fractional part."],
      ["const", "Keeps the value of pi fixed."],
      ["%f and %.2f", "Read a float with scanf and print the result to two decimal places with printf."]
    ],
    inputCheck: { call: 'scanf("%f", &radius)', expected: 1 },
    sample: "Enter radius: 5\nArea = 78.54",
    change: "Print the result to three decimal places.",
    practice: "Read a radius and find the circumference using 2 × π × radius.",
    code: String.raw`#include <stdio.h>

int main(void)
{
    const float pi = 3.14159;
    float radius, area;

    printf("Enter radius: ");
    scanf("%f", &radius);

    area = pi * radius * radius;

    printf("Area = %.2f\n", area);

    return 0;
}`
  },
  {
    title: "Total and average marks",
    problem: "Read marks for three subjects and calculate their total and average.",
    notes: [
      ["Total", "Add the three integer marks and store the result."],
      ["(float)total", "Converts the total to a float for the division so the average can keep its fractional part."],
      ["%.2f", "Displays the average to two decimal places."]
    ],
    sample: "Enter three marks: 70 80 91\nTotal = 241\nAverage = 80.33",
    change: "Remove (float) from the calculation. Predict what happens to the average.",
    practice: "Calculate the total and average for four subjects.",
    code: String.raw`#include <stdio.h>

int main(void)
{
    int first, second, third, total;
    float average;

    printf("Enter three marks: ");
    if (scanf("%d %d %d", &first, &second, &third) != 3)
    {
        return 1;
    }

    total = first + second + third;
    average = (float)total / 3;

    printf("Total = %d\n", total);
    printf("Average = %.2f\n", average);

    return 0;
}`
  },
  {
    title: "Quotient and remainder",
    problem: "Divide 17 by 5 and display the quotient and what is left over.",
    notes: [
      ["/", "Division with two integers drops the fractional part."],
      ["%", "Gives the remainder after integer division."],
      ["Divisor", "Must be nonzero for both operations."]
    ],
    sample: "Quotient = 3\nRemainder = 2",
    change: "Change 17 to 20 and predict the remainder.",
    practice: "Use division and remainder to turn 155 minutes into hours and leftover minutes.",
    code: String.raw`#include <stdio.h>

int main(void)
{
    int dividend = 17;
    int divisor = 5;
    int quotient = dividend / divisor;
    int remainder = dividend % divisor;

    printf("Quotient = %d\n", quotient);
    printf("Remainder = %d\n", remainder);

    return 0;
}`
  },
  {
    title: "Swap two numbers",
    problem: "Exchange the values of two variables.",
    notes: [
      ["Assignment (=)", "Replaces the value on the left with the value on the right."],
      ["temp", "Saves the original value of a before it is replaced."],
      ["Order", "Save a, move b into a, then move temp into b."]
    ],
    sample: "Before: a = 10, b = 20\nAfter:  a = 20, b = 10",
    change: "Trace all three variables by hand using a = 4 and b = 9.",
    practice: "Read two integers, swap them, and display the new values.",
    code: String.raw`#include <stdio.h>

int main(void)
{
    int a = 10;
    int b = 20;
    int temp;

    printf("Before: a = %d, b = %d\n", a, b);

    temp = a;
    a = b;
    b = temp;

    printf("After:  a = %d, b = %d\n", a, b);

    return 0;
}`
  },
  {
    title: "A character and its ASCII value",
    problem: "Display a character and its numeric code.",
    notes: [
      ["char and 'A'", "Store one character. Single quotes surround a character literal."],
      ["%c and %d", "Print the symbol with %c or its integer code with %d."],
      ["ASCII", "On an ASCII-compatible system, A is 65 and a is 97."]
    ],
    sample: "Character = A\nCode = 65",
    change: "Run the program with lowercase a. Compare the two codes.",
    practice: "Print the numeric codes of the characters '0' and '9'.",
    code: String.raw`#include <stdio.h>

int main(void)
{
    char letter = 'A';

    printf("Character = %c\n", letter);
    printf("Code = %d\n", letter);

    return 0;
}`
  },
  {
    title: "Voting age",
    problem: "Print a message if the age entered is 18 or above.",
    notes: [
      ["if", "Runs the statements inside the braces when the condition is true."],
      [">=", "Means greater than or equal to. An age of 18 passes the test."],
      ["False condition", "At age 15, the program skips the message and ends."]
    ],
    sample: "Enter your age: 18\nYou can vote.",
    change: "Try 15, 18 and 20. When does the message appear?",
    practice: "Print “Discount available” for customers aged 60 or above.",
    code: String.raw`#include <stdio.h>

int main(void)
{
    int age;

    printf("Enter your age: ");
    scanf("%d", &age);

    if (age >= 18)
    {
        printf("You can vote.\n");
    }

    return 0;
}`
  },
  {
    title: "Pass or fail",
    problem: "Use 40 as the passing mark for this exercise. Print Pass or Fail.",
    notes: [
      ["if", "Checks whether the mark reaches 40."],
      ["else", "Runs when the condition is false."],
      ["Boundary", "39 gives Fail. Exactly 40 gives Pass."]
    ],
    sample: "Enter marks: 39\nFail",
    change: "Change the passing mark to 50 and test 49 and 50.",
    practice: "Extend the voting program to print a message for people under 18.",
    code: String.raw`#include <stdio.h>

int main(void)
{
    int marks;

    printf("Enter marks: ");
    scanf("%d", &marks);

    if (marks >= 40)
    {
        printf("Pass\n");
    }
    else
    {
        printf("Fail\n");
    }

    return 0;
}`
  },
  {
    title: "Odd or even",
    problem: "Read an integer and decide whether it is odd or even.",
    notes: [
      ["number % 2", "Finds the remainder after division by 2."],
      ["==", "Compares two values for equality. A single = assigns a value."],
      ["Remainder of 0", "Every even number, including zero, divides evenly by 2."]
    ],
    sample: "Enter an integer: 17\nOdd",
    change: "Test 0, 8 and -3. Predict the remainder each time.",
    practice: "Check whether an integer is divisible by 5.",
    code: String.raw`#include <stdio.h>

int main(void)
{
    int number;

    printf("Enter an integer: ");
    scanf("%d", &number);

    if (number % 2 == 0)
    {
        printf("Even\n");
    }
    else
    {
        printf("Odd\n");
    }

    return 0;
}`
  },
  {
    title: "Positive, negative or zero",
    problem: "Classify an integer by comparing it with zero.",
    notes: [
      ["else if", "Checks another condition when the first one fails."],
      ["< and >", "Compare values using less than and greater than."],
      ["else", "Zero is the only value left after both tests fail."]
    ],
    sample: "Enter an integer: -4\nNegative",
    change: "Try zero. Which branch prints the answer?",
    practice: "Compare a number with 100 and print Below, Equal or Above.",
    code: String.raw`#include <stdio.h>

int main(void)
{
    int number;

    printf("Enter an integer: ");
    scanf("%d", &number);

    if (number > 0)
    {
        printf("Positive\n");
    }
    else if (number < 0)
    {
        printf("Negative\n");
    }
    else
    {
        printf("Zero\n");
    }

    return 0;
}`
  },
  {
    title: "Greater of two numbers",
    problem: "Compare two integers and report a tie if they are equal.",
    notes: [
      ["a > b", "Checks whether the first number is greater."],
      ["b > a", "Checks whether the second number is greater."],
      ["Tie", "If neither number is greater, the values are equal."]
    ],
    sample: "Enter two numbers: 7 12\nGreater = 12",
    change: "Try 9 and 9. Which message appears?",
    practice: "Read two marks and display the lower mark, or report a tie.",
    code: String.raw`#include <stdio.h>

int main(void)
{
    int a, b;

    printf("Enter two numbers: ");
    scanf("%d %d", &a, &b);

    if (a > b)
    {
        printf("Greater = %d\n", a);
    }
    else if (b > a)
    {
        printf("Greater = %d\n", b);
    }
    else
    {
        printf("Both numbers are equal.\n");
    }

    return 0;
}`
  },
  {
    title: "Greatest of three numbers",
    problem: "Read three integers and display the greatest value.",
    notes: [
      ["&&", "Means logical AND. Both comparisons must be true."],
      ["a >= b && a >= c", "Checks that a is at least as large as each of the other values."],
      ["Ties", "Using >= lets two numbers share the greatest value."]
    ],
    sample: "Enter three numbers: 9 9 4\nGreatest = 9",
    change: "Move the largest number to each position and try again.",
    practice: "Find the smallest of three numbers.",
    code: String.raw`#include <stdio.h>

int main(void)
{
    int a, b, c;

    printf("Enter three numbers: ");
    scanf("%d %d %d", &a, &b, &c);

    if (a >= b && a >= c)
    {
        printf("Greatest = %d\n", a);
    }
    else if (b >= c)
    {
        printf("Greatest = %d\n", b);
    }
    else
    {
        printf("Greatest = %d\n", c);
    }

    return 0;
}`
  },
  {
    title: "Scholarship eligibility",
    problem: "For this exercise, a scholarship requires at least 80 marks and 90% attendance.",
    notes: [
      ["Nested if", "An if statement can sit inside another if statement."],
      ["Outer test", "The program checks marks first."],
      ["Inner test", "Only students with at least 80 marks reach the attendance check."]
    ],
    sample: "Enter marks and attendance percentage: 85 88\nAttendance too low.",
    change: "Keep the marks at 85 and increase attendance to 90.",
    practice: "Check whether a student aged at least 16 has a permission slip before admitting them to a trip.",
    code: String.raw`#include <stdio.h>

int main(void)
{
    int marks, attendance;

    printf("Enter marks and attendance percentage: ");
    scanf("%d %d", &marks, &attendance);

    if (marks >= 80)
    {
        if (attendance >= 90)
        {
            printf("Eligible for scholarship.\n");
        }
        else
        {
            printf("Attendance too low.\n");
        }
    }
    else
    {
        printf("Marks too low.\n");
    }

    return 0;
}`
  },
  {
    title: "Grade calculator",
    problem: "Assign a grade using this practice scale. A starts at 80, B at 60, C at 40 and F is below 40.",
    notes: [
      ["else if ladder", "Checks conditions in order and runs the first matching branch."],
      ["Highest first", "A mark of 85 also passes the tests for 60 and 40. The first match gives A."],
      ["||", "Logical OR catches either invalid case, below 0 or above 100."]
    ],
    sample: "Enter marks: 72\nGrade B",
    change: "Test 39, 40, 59, 60, 79 and 80. Where does each grade begin?",
    practice: "Add an A+ grade for marks of 90 or more.",
    code: String.raw`#include <stdio.h>

int main(void)
{
    int marks;

    printf("Enter marks: ");
    scanf("%d", &marks);

    if (marks < 0 || marks > 100)
    {
        printf("Invalid marks\n");
    }
    else if (marks >= 80)
    {
        printf("Grade A\n");
    }
    else if (marks >= 60)
    {
        printf("Grade B\n");
    }
    else if (marks >= 40)
    {
        printf("Grade C\n");
    }
    else
    {
        printf("Grade F\n");
    }

    return 0;
}`
  },
  {
    title: "Leap year",
    problem: "Check whether a positive year is a leap year in the Gregorian calendar.",
    notes: [
      ["||", "Logical OR is true when at least one side is true."],
      ["!", "Logical NOT reverses a condition. Here it excludes years divisible by 100 from the four-year rule."],
      ["Century years", "1900 fails the 400 test. The year 2000 passes it."]
    ],
    sample: "Enter a year: 2000\nLeap year",
    change: "Predict the results for 1900, 2023, 2024 and 2100.",
    practice: "Check whether a number is divisible by 3 or 5 but not by 10.",
    code: String.raw`#include <stdio.h>

int main(void)
{
    int year;

    printf("Enter a year: ");
    scanf("%d", &year);

    if (year % 400 == 0 || (year % 4 == 0 && !(year % 100 == 0)))
    {
        printf("Leap year\n");
    }
    else
    {
        printf("Not a leap year\n");
    }

    return 0;
}`
  },
  {
    title: "Menu-driven calculator",
    problem: "Choose an operation from the menu and calculate the result for two numbers.",
    notes: [
      ["switch and case", "The value of choice selects the matching case."],
      ["break", "Leaves the switch after the selected operation."],
      ["default", "Handles any choice outside the menu."]
    ],
    sample: "1. Add\n2. Subtract\n3. Multiply\n4. Divide\nChoose an operation: 4\nEnter two numbers: 7 2\nResult = 3.50",
    change: "Choose 4 and enter 7 and 0. Which message appears?",
    practice: "Build a menu that calculates the area or perimeter of a rectangle.",
    code: String.raw`#include <stdio.h>

int main(void)
{
    int choice;
    float a, b;

    printf("1. Add\n2. Subtract\n3. Multiply\n4. Divide\n");
    printf("Choose an operation: ");
    scanf("%d", &choice);

    printf("Enter two numbers: ");
    scanf("%f %f", &a, &b);

    switch (choice)
    {
        case 1:
            printf("Result = %.2f\n", a + b);
            break;
        case 2:
            printf("Result = %.2f\n", a - b);
            break;
        case 3:
            printf("Result = %.2f\n", a * b);
            break;
        case 4:
            if (b == 0)
            {
                printf("Cannot divide by zero.\n");
            }
            else
            {
                printf("Result = %.2f\n", a / b);
            }
            break;
        default:
            printf("Invalid choice\n");
    }

    return 0;
}`
  },
  {
    title: "Maximum using the ternary operator",
    problem: "Use a single expression to choose the larger of two integers.",
    notes: [
      ["? :", "The conditional operator chooses one of two values."],
      ["a > b ? a : b", "If a is greater, choose a. Otherwise choose b."],
      ["maximum", "Stores the chosen value. Equal inputs give the same maximum."]
    ],
    sample: "Enter two numbers: 15 8\nMaximum = 15",
    change: "Replace > with < and rename the result minimum.",
    practice: "Use the ternary operator to print Even or Odd for an integer.",
    code: String.raw`#include <stdio.h>

int main(void)
{
    int a, b, maximum;

    printf("Enter two numbers: ");
    scanf("%d %d", &a, &b);

    maximum = (a > b) ? a : b;

    printf("Maximum = %d\n", maximum);

    return 0;
}`
  }
];
