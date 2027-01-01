class BasePage {
    protected baseURL: string;
    constructor(baseURL: string) {
        this.baseURL = baseURL;
    }

    protected navigate(path: string) {
        console.log("Navigate to :" + this.baseURL + path)
    }
}

class LoginPage extends BasePage {

    //constructor(baseURL){super(baseURL)}
    login(user: string): void {
        this.navigate("/login")
        console.log(`Enter '${user}' into username field`)
        console.log("click on login button")
    }
}

let page = new LoginPage("https://staging.com")
page.login("admin")