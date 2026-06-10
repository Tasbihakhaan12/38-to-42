// Question 1: Power function (a raised to b)
// Explanation: We create a function that multiplies the base by itself exponent times.
// Sample output: 2 raised to 3 is 8.
function calculatePower(base, exponent) {
    var result = 1;
    var counter = 0;
    while (counter < exponent) {
        result = result * base;
        counter = counter + 1;
    }
    return result;
}

var baseInput = prompt("Question 1: Enter the base number (a):");
var exponentInput = prompt("Question 1: Enter the exponent number (b):");
var baseNumber = parseFloat(baseInput);
var exponentNumber = parseInt(exponentInput, 10);
if (isNaN(baseNumber) || isNaN(exponentNumber)) {
    console.log("Question 1: Please enter valid numbers for base and exponent.");
} else {
    var powerResult = calculatePower(baseNumber, exponentNumber);
    console.log("Question 1: " + baseNumber + " raised to " + exponentNumber + " is " + powerResult + ".");
    document.write("Question 1: " + baseNumber + " raised to " + exponentNumber + " is " + powerResult + ".<br>");
}

// Question 2: Leap year checker
// Explanation: We check if a year is divisible by 4 and not by 100, or divisible by 400.
// Sample output: 2024 is a leap year.
function isLeapYear(year) {
    if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
        return true;
    } else {
        return false;
    }
}

var yearInput = prompt("Question 2: Enter a year to check:");
var yearNumber = parseInt(yearInput, 10);
if (isNaN(yearNumber)) {
    console.log("Question 2: Please enter a valid year.");
} else {
    if (isLeapYear(yearNumber)) {
        console.log("Question 2: " + yearNumber + " is a leap year.");
        document.write("Question 2: " + yearNumber + " is a leap year.<br>");
    } else {
        console.log("Question 2: " + yearNumber + " is not a leap year.");
        document.write("Question 2: " + yearNumber + " is not a leap year.<br>");
    }
}

// Question 3: Triangle area using functions
// Explanation: We compute the semi-perimeter and then apply Heron's formula for area.
// Sample output: Triangle area is 6.
function calculateTriangleArea(side1, side2, side3) {
    var semiPerimeter = (side1 + side2 + side3) / 2;
    var areaValue = Math.sqrt(semiPerimeter * (semiPerimeter - side1) * (semiPerimeter - side2) * (semiPerimeter - side3));
    return areaValue;
}

var sideAInput = prompt("Question 3: Enter side a of the triangle:");
var sideBInput = prompt("Question 3: Enter side b of the triangle:");
var sideCInput = prompt("Question 3: Enter side c of the triangle:");
var sideA = parseFloat(sideAInput);
var sideB = parseFloat(sideBInput);
var sideC = parseFloat(sideCInput);
if (isNaN(sideA) || isNaN(sideB) || isNaN(sideC)) {
    console.log("Question 3: Please enter valid triangle side lengths.");
} else {
    var areaResult = calculateTriangleArea(sideA, sideB, sideC);
    console.log("Question 3: The triangle area is " + areaResult + ".");
    document.write("Question 3: The triangle area is " + areaResult + ".<br>");
}

// Question 4: Average & percentage calculation
// Explanation: We calculate the total marks, average marks, and percentage for three subjects.
// Sample output: Average is 85 and percentage is 85%.
function calculateAverage(totalMarks, numberOfSubjects) {
    return totalMarks / numberOfSubjects;
}

function calculatePercentage(totalMarksObtained, totalMarksPossible) {
    return (totalMarksObtained / totalMarksPossible) * 100;
}

var subject1Input = prompt("Question 4: Enter marks for subject 1:");
var subject2Input = prompt("Question 4: Enter marks for subject 2:");
var subject3Input = prompt("Question 4: Enter marks for subject 3:");
var marks1 = parseFloat(subject1Input);
var marks2 = parseFloat(subject2Input);
var marks3 = parseFloat(subject3Input);
var totalMarksPossible = 300;
if (isNaN(marks1) || isNaN(marks2) || isNaN(marks3)) {
    console.log("Question 4: Please enter valid marks for all subjects.");
} else {
    var totalMarksObtained = marks1 + marks2 + marks3;
    var averageMarks = calculateAverage(totalMarksObtained, 3);
    var percentageResult = calculatePercentage(totalMarksObtained, totalMarksPossible);
    console.log("Question 4: Total marks = " + totalMarksObtained + ", Average = " + averageMarks + ", Percentage = " + percentageResult + "%.");
    document.write("Question 4: Total marks = " + totalMarksObtained + ", Average = " + averageMarks + ", Percentage = " + percentageResult + "%.<br>");
}

// Question 5: Custom indexOf function
// Explanation: We loop through the text and return the first index where the character appears.
// Sample output: Index of 'a' in "hello apple" is 6.
function customIndexOf(text, searchChar) {
    var index = -1;
    var i = 0;
    while (i < text.length) {
        if (text.charAt(i) === searchChar) {
            index = i;
            break;
        }
        i = i + 1;
    }
    return index;
}

var fullText = prompt("Question 5: Enter the text string:");
var searchCharacter = prompt("Question 5: Enter the character to search for:");
if (fullText === null || searchCharacter === null || searchCharacter.length === 0) {
    console.log("Question 5: Please enter both text and a search character.");
} else {
    var searchChar = searchCharacter.charAt(0);
    var foundIndex = customIndexOf(fullText, searchChar);
    console.log("Question 5: Custom index of '" + searchChar + "' in \"" + fullText + "\" is " + foundIndex + ".");
    document.write("Question 5: Custom index of '" + searchChar + "' in \"" + fullText + "\" is " + foundIndex + ".<br>");
}

// Question 6: Remove vowels from sentence
// Explanation: We build a new sentence only with consonants and non-vowel characters.
// Sample output: Input: "Hello World" -> Output: "Hll Wrld".
function removeVowels(text) {
    var resultText = "";
    var i = 0;
    while (i < text.length) {
        var currentChar = text.charAt(i);
        var lowerChar = currentChar.toLowerCase();
        if (lowerChar !== "a" && lowerChar !== "e" && lowerChar !== "i" && lowerChar !== "o" && lowerChar !== "u") {
            resultText = resultText + currentChar;
        }
        i = i + 1;
    }
    return resultText;
}

var sentenceInput = prompt("Question 6: Enter a sentence to remove vowels from:");
if (sentenceInput === null) {
    console.log("Question 6: Please enter a sentence.");
} else {
    var noVowelText = removeVowels(sentenceInput);
    console.log("Question 6: Text without vowels: " + noVowelText);
    document.write("Question 6: Text without vowels: " + noVowelText + "<br>");
}

// Question 7: Count successive vowels using switch
// Explanation: We check each pair of letters and count how many times two vowels occur one after another.
// Sample output: "beautiful" has 2 successive vowel pairs.
function countSuccessiveVowels(text) {
    var count = 0;
    var i = 0;
    while (i < text.length - 1) {
        var firstChar = text.charAt(i).toLowerCase();
        var secondChar = text.charAt(i + 1).toLowerCase();
        var isFirstVowel = false;
        var isSecondVowel = false;
        switch (firstChar) {
            case "a":
            case "e":
            case "i":
            case "o":
            case "u":
                isFirstVowel = true;
                break;
            default:
                break;
        }
        switch (secondChar) {
            case "a":
            case "e":
            case "i":
            case "o":
            case "u":
                isSecondVowel = true;
                break;
            default:
                break;
        }
        if (isFirstVowel && isSecondVowel) {
            count = count + 1;
        }
        i = i + 1;
    }
    return count;
}

var vowelSentence = prompt("Question 7: Enter a sentence to count consecutive vowels:");
if (vowelSentence === null) {
    console.log("Question 7: Please enter a sentence.");
} else {
    var vowelPairCount = countSuccessiveVowels(vowelSentence);
    console.log("Question 7: Number of successive vowel pairs: " + vowelPairCount);
    document.write("Question 7: Number of successive vowel pairs: " + vowelPairCount + "<br>");
}

// Question 8: Distance converter
// Explanation: We convert kilometers to meters, feet, inches, and centimeters using fixed conversion values.
// Sample output: 5 km = 5000 m, 16404 ft, 196850 in, 500000 cm.
function convertDistance(kilometers) {
    var meter = kilometers * 1000;
    var feet = kilometers * 3280.84;
    var inches = kilometers * 39370.08;
    var centimeters = kilometers * 100000;
    var conversions = {
        meter: meter,
        feet: feet,
        inches: inches,
        centimeters: centimeters
    };
    return conversions;
}

var kilometerInput = prompt("Question 8: Enter distance in kilometers:");
var kilometersValue = parseFloat(kilometerInput);
if (isNaN(kilometersValue)) {
    console.log("Question 8: Please enter a valid number for kilometers.");
} else {
    var distanceResults = convertDistance(kilometersValue);
    console.log("Question 8: " + kilometersValue + " km = " + distanceResults.meter + " meters, " + distanceResults.feet + " feet, " + distanceResults.inches + " inches, " + distanceResults.centimeters + " centimeters.");
    document.write("Question 8: " + kilometersValue + " km = " + distanceResults.meter + " meters, " + distanceResults.feet + " feet, " + distanceResults.inches + " inches, " + distanceResults.centimeters + " centimeters.<br>");
}

// Question 9: Overtime pay calculator
// Explanation: We calculate overtime pay only for hours worked above 40 using a fixed rate.
// Sample output: Overtime pay for 45 hours is 250.
function calculateOvertimePay(hoursWorked, ratePerHour) {
    if (hoursWorked <= 40) {
        return 0;
    }
    var overtimeHours = hoursWorked - 40;
    return overtimeHours * ratePerHour;
}

var hoursWorkedInput = prompt("Question 9: Enter total working hours:");
var overtimeRateInput = prompt("Question 9: Enter overtime rate per hour:");
var totalHours = parseFloat(hoursWorkedInput);
var overtimeRate = parseFloat(overtimeRateInput);
if (isNaN(totalHours) || isNaN(overtimeRate)) {
    console.log("Question 9: Please enter valid numbers for hours and rate.");
} else {
    var overtimePay = calculateOvertimePay(totalHours, overtimeRate);
    console.log("Question 9: Overtime pay for " + totalHours + " hours is " + overtimePay + ".");
    document.write("Question 9: Overtime pay for " + totalHours + " hours is " + overtimePay + ".<br>");
}

// Question 10: Currency notes calculator
// Explanation: We use division and remainder to count how many 100, 50, and 10 notes are needed.
// Sample output: For 760, notes are 7 x100, 1 x50, 1 x10.
function calculateCurrencyNotes(amount) {
    var notes100 = 0;
    var notes50 = 0;
    var notes10 = 0;
    var remainingAmount = amount;

    notes100 = Math.floor(remainingAmount / 100);
    remainingAmount = remainingAmount - notes100 * 100;

    notes50 = Math.floor(remainingAmount / 50);
    remainingAmount = remainingAmount - notes50 * 50;

    notes10 = Math.floor(remainingAmount / 10);
    remainingAmount = remainingAmount - notes10 * 10;

    return {
        notes100: notes100,
        notes50: notes50,
        notes10: notes10,
        remainder: remainingAmount
    };
}

var currencyInput = prompt("Question 10: Enter the amount to withdraw:");
var withdrawAmount = parseInt(currencyInput, 10);
if (isNaN(withdrawAmount) || withdrawAmount < 0) {
    console.log("Question 10: Please enter a valid positive amount.");
} else {
    var noteCounts = calculateCurrencyNotes(withdrawAmount);
    console.log("Question 10: For amount " + withdrawAmount + ", 100 notes = " + noteCounts.notes100 + ", 50 notes = " + noteCounts.notes50 + ", 10 notes = " + noteCounts.notes10 + ".");
    document.write("Question 10: For amount " + withdrawAmount + ", 100 notes = " + noteCounts.notes100 + ", 50 notes = " + noteCounts.notes50 + ", 10 notes = " + noteCounts.notes10 + ".<br>");
}