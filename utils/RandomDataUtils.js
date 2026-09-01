class RandomDataUtils {

    static firstNames = [

        "Michael",
        "Dorge",
        "smith",
        "David",
        "James",
        "Robert",
        "William",
        "Daniel",
        "Matthew",
        "Christopher",
        "Andrew",
        "Joseph",
        "Thomas",
        "Alex",
        "Ryan",
        "Kevin"
    ];

    static lastNames = [
        "Smith",
        "Johnson",
        "Williams",
        "Brown",
        "Jones",
        "Miller",
        "Davis",
        "Wilson",
        "Anderson",
        "Taylor",
        "Thomas",
        "Moore",
        "Jackson",
        "Martin",
        "Lee"
    ];

    static getRandomItem(array) {

        const randomIndex = Math.floor(Math.random() * array.length);
        return array[randomIndex];

    }

    static getRandomFirstName() {
        return this.getRandomItem(this.firstNames);
    }

    static getRandomLastName() {
        return this.getRandomItem(this.lastNames);
    }

    static getRandomemail() {

        const firstName = this.getRandomFirstName();

        const lastName = this.getRandomLastName();

        const timeStamp = Date.now();

        return `${firstName.toLowerCase()}.${lastName.toLowerCase()}${timeStamp}@test.com`;
    }

    static generateRandomPhoneNumber() {

        const areaCode =
            Math.floor(100 + Math.random() * 900);

        const firstThreeDigits =
            Math.floor(100 + Math.random() * 900);

        const lastFourDigits =
            Math.floor(1000 + Math.random() * 9000);

        return `${areaCode}${firstThreeDigits}${lastFourDigits}`;
    }
}


module.exports = { RandomDataUtils };