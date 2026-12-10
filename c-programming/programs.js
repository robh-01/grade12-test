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
  }
];
