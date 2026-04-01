package mainjava;

import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.FindBy;
import org.openqa.selenium.support.PageFactory;

public class SocialPage extends BaseClass {

	
	
	
	@FindBy(xpath="//a[contains(.,'SOCIAL')]")
	WebElement seesocial;
	
	
	
	public SocialPage(WebDriver driver) {
	this.driver = driver;
	PageFactory.initElements(driver,this);
	
	}
	
	public void social() {
		seesocial.click();
	}
	
	
	
}
