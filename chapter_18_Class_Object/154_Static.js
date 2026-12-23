class Student {
    static courseName = "Playwright with TS"
    static mentor = "bhagya"

    //constructor
    constructor(sName, sAge, sPhone) {
        this.sName = sName;
        this.sAge = sAge;
        this.sPhone = sPhone;
    }

    //attribute


    //methods 
    //non-static - access both static and non-static variable
    //static - access only static variables
    static display() {
        console.log("Student name:", this.sName)
        console.log("Course name:", Student.courseName)
    }
}

const s1 = new Student("Tina", 23, 668767698)
//s1.display()
Student.display()