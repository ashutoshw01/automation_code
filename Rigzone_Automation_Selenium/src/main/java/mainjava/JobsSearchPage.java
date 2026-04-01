package mainjava;



import java.time.Duration;

import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.interactions.Actions;
import org.openqa.selenium.support.FindBy;
import org.openqa.selenium.support.PageFactory;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;

public class JobsSearchPage extends BaseClass {
	
	//WebDriver driver;
	
	
    
    @FindBy(xpath =  "//a[contains(.,'Oil & Gas Jobs ▼')]" )
    WebElement oilandgasjobs;
    
    @FindBy(xpath="//a[contains(.,'Search Jobs')]")
    WebElement SearchJobs;
    
    @FindBy (id = "txtSearch")
    WebElement searchfield;
    
    @FindBy (id = "btnBasicSearch")
    WebElement btnSearch;

    // Initialization of page variables - locators of the current page
    public  JobsSearchPage(WebDriver driver) {
        this.driver = driver;
        PageFactory.initElements(driver, this);
    }

    
    
    public void verifyjobhome(String jobserach,WebDriver driver) throws InterruptedException {
    	
    	Actions act = new Actions(driver);
    	act.moveToElement(oilandgasjobs).perform();
    	
    	
    	 WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));
    	 wait.until(ExpectedConditions.visibilityOf(SearchJobs));
    	 
    	 
    	
    	SearchJobs.click();
    	searchfield.click();
    	searchfield.sendKeys(jobserach);
    	btnSearch.click();
    	
    	Thread.sleep(5000);
    	
    }
   
    

}




