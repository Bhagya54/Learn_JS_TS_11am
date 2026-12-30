interface BasePage{
    url:string;
    title:string
}

interface LoginPage extends BasePage{
    usernameSelector: string;
    passwordSelector: string;
    loginButtonSelector: string;
}

interface TrailPage extends BasePage{
    usernameSelector: string;
    submitButtonSelector: string;
}

let loginPage:LoginPage={
    url:"/login",
    title:"Login Page",
    usernameSelector:'#username',
    passwordSelector:'#pswd',
    loginButtonSelector:"#login"
}

let trailPage:TrailPage={
    url:"/trial",
    title:"Free Trial Page",
    usernameSelector:'#username',
    submitButtonSelector:"#submit"
}

console.log("URL:",loginPage.url)
console.log("Title:",loginPage.title)
console.log("usernameSelector:",loginPage.usernameSelector)