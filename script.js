function greetUser(name) {
    console.log("Hello, " + name);
}

const user = {
    name: "Lisbet",
    role: "Developer",
    profile: {
        age: 20
    }
};
greetUser(user.name);

if (user.profile) {
    console.log("User age is:", user.profile.age);
}