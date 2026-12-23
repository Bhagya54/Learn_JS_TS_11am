class BasePage {
    open(name) {
        console.log("[open]", name)
    }
}

class AuthPage extends BasePage {
    login(user) {
        console.log("[Login]", user)
    }
}

class AdminPage extends AuthPage {
    manageUser() {
        console.log("[Admin] Manage Users")
    }
}

const ad1 = new AdminPage()
ad1.open("Chrome")
ad1.login("Admin")
ad1.manageUser()