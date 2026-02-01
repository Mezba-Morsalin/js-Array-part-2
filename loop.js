let courseList = ["Html","Css","JavaScript","React","Next","Node","Express","MongoDB"];

for (const course of courseList) {
    console.log(course);
}

// For loop
for (let i = 0; i < courseList.length; i++) {
    console.log(i);
    console.log(courseList[i]);
}

let i = 0;
while (i < courseList.length) {
    console.log(i);
    console.log(courseList[i]);
    i++;
}