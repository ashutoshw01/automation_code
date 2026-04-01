package mainjava;

import java.time.Duration;

import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.interactions.Actions;
import org.openqa.selenium.support.FindBy;
import org.openqa.selenium.support.PageFactory;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;

public class JobsByCategoryPage  extends BaseClass{

	
	@FindBy(xpath ="//a[contains(.,'Oil & Gas Jobs ▼')]")
	WebElement opencategories;
	
	@FindBy (xpath = "//a[contains(@href,'https://www.rigzone.com/oil/jobs/categories/')]")
	WebElement viewcategories;
	
	@FindBy (linkText ="Drilling Operations")
	WebElement drilling;
	
	
	public JobsByCategoryPage(WebDriver driver) {
		
		this.driver = driver;
		PageFactory.initElements(driver, this);
	}
	
			
	public void viewcategory() {
		WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(20));
		wait.until(ExpectedConditions.elementToBeClickable(opencategories));

		Actions act = new Actions(driver);
		act.moveToElement(opencategories).perform();

		wait.until(ExpectedConditions.elementToBeClickable(viewcategories)).click();
		wait.until(ExpectedConditions.elementToBeClickable(drilling)).click();
	}
}