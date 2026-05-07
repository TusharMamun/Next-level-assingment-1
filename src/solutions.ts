//Problem -1

 const filterEvenNumbers=(numbers:number[]):number[]=>{
    return numbers.filter(nu=>nu % 2==0)
 }
//problem-2
const reverseString=(Inputstrings:string):string=>{
    return Inputstrings.split('').reverse().join('')
}
//problem-3
type StringOrNumber =number | string
const checkType =(inputData:StringOrNumber):string=>{
 if(typeof inputData=='string'){
   return "String";
 }else{
    return "Number";
 }
}
//problem 4 
// const user = { id: 1, name: "John Doe", age: 21 };
const getProperty=<X>(obj:X,key:keyof X)=>{
    return obj[key]
}
// const result = getProperty(user, "name");
//problem 5

interface Book{
    title:string,
    author:string,
  publishedYear: number,
}
interface  withStatus extends Book{
    isRead: boolean
}
const toggleReadStatus=(book:Book):withStatus=>{
        return {...book,isRead:true}

}
//problem 6
class Student{
    name:string
    age:number;
    grade:string
    constructor(name:string,age:number,grade:string){
this.name = name;
this.age= age,
this.grade = grade
    }
    getDetails(){
console.log(`"Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}";`)
    }
// faa
}
// const student = new Student("Alice", 20, "A");
// student.getDetails()
///problem -7

const getIntersection=(input1:number[],input2:number[])=>{
    const filterdData = input1.filter(item=>input2.includes(item))
    return filterdData
}
console.log(getIntersection([1, 2, 3, 4, 5], [3, 4, 5, 6, 7]))