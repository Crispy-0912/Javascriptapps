const student_details = () => {
  console.log("Student info");
  setTimeout(() => {
    let roll_nums = [1, 2, 3, 4];
    console.log(roll_nums);
    setTimeout(
      () => {
        const data = {
          name: "Crispy",
          qualification: "B.Tech",
        };
        console.log(`name is ${data.name} 
        qualification is ${data.qualification}
        roll no ${roll_nums}`);
      },
      2000,
      roll_nums[1]
    );
  }, 2000);
};
student_details();
