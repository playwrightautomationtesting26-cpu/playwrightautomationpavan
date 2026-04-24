
exports.LoginPage = 
class LoginPage {

    constructor(page) {
        this.page = page;
        this.LoginLink = page.locator('#login2');
        this.UserNameInput = page.locator('#loginusername');
        this.PasswordInput = page.locator('#loginpassword');
        this.LoginButton =  page.locator("//button[normalize-space()='Log in']");
    }

    async gotoLoginPage(){
        await this.page.goto('https://demoblaze.com/');
    }

    async login(UserName, Password){
        await this.LoginLink.click();
        await this.UserNameInput.fill(UserName);
        await this.PasswordInput.fill(Password);
        await this.LoginButton.click();
    }

}
