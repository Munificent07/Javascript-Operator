// const arrayType = ["Munificent", "Nurudeen", "Mathematics" ]
// console.log(arrayType);
const length = 5;
const breadth = 10;
const radius = 2;
const height = 1.7;
const weight = 50;
const base = 30;

// Area of a triangle
const areaOfATriangle = 0.5 * length * breadth;
console.log("Area of a Triangle is " + areaOfATriangle);

//  Area of square
const AreaOfASquare = length * breadth;
console.log("Area of a Square is " + AreaOfASquare);

// Area of a Circle

const areaOfACircle = (22 / 7) * Math.pow(radius, 2);
console.log("Area of a circle is " + areaOfACircle);

// Area of a Rhombus
const areaOfARhombus = length * breadth * 0.5;
console.log("Area of a Rhombus is " + areaOfARhombus);

// Area  of a Trapezium
const areaOfATrapezium = 0.5 * (length + breadth) * height;
console.log("Area of a Trapezium is " + areaOfATrapezium);

// Area of BMI
const theBodyMassIndex = weight / Math.pow(height, 2);
console.log("The body Mass index is " + theBodyMassIndex);

// Area of Parallelogram
const AreaOfParallelogram = base * height;
console.log("Area of a Parallelogram is " + AreaOfParallelogram);
