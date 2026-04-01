package mainjava;

import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.FindBy;
import org.openqa.selenium.support.PageFactory;

public class Loginpage extends BaseClass {

   // WebDriver driver;

    // All locators
    @FindBy(id = "EmailAddress")
    WebElement username;

    @FindBy(id = "Password")
    WebElement password;

    @FindBy(id = "btnlogin")
    WebElement btnlogin;

   

    // Initialization of page variables - locators of the current page
    public Loginpage(WebDriver driver) {
        this.driver = driver;
        PageFactory.initElements(driver, this);
    }

    // Method to perform login
    public void LoginMethod(String userNameData, String PasswordData) {
        username.sendKeys(userNameData);
        password.sendKeys(PasswordData);
        btnlogin.click();
    }
}
