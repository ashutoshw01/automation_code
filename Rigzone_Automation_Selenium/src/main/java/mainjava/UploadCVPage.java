package mainjava;

import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.interactions.Actions;
import org.openqa.selenium.support.FindBy;
import org.openqa.selenium.support.PageFactory;

public class UploadCVPage extends BaseClass {
	
	
	@FindBy (xpath ="//div[@class='userinfo_dropdownmenu']") 
	WebElement userinfo;
	
	@FindBy(xpath="//a[@href='/jobs/candidate_home.asp']")
	WebElement cdhub;
	
	@FindBy (linkText ="UPLOAD NEW CV/RESUME")
	WebElement upld;

	@FindBy(xpath = "//input[@type='file']")
	WebElement fileInput;
	
	@FindBy(xpath ="//input[@id='btnUploadResume']")
	WebElement ClickContinue;
	
	@FindBy (xpath = "//input[@id='btnSavePersonalData']")
	WebElement SavePersonal;
	
	@FindBy (xpath = "//input[@id='btnSaveMoreAbout']")
	WebElement SaveMore;

	
	public UploadCVPage (WebDriver driver) {
		
		this.driver = driver;
        PageFactory.initElements(driver, this);
	}
	
	public void candidatehub () throws InterruptedException {
		Actions act = new Actions(driver);
		act.moveToElement(userinfo).perform();
		
		Thread.sleep(3000);
		cdhub.click();
		
		
		JavascriptExecutor js = (JavascriptExecutor) driver;
        js.executeScript("window.scrollBy(0, 200);");
        
        upld.click();
        JavascriptExecutor js1 = (JavascriptExecutor) driver;
        js1.executeScript("window.scrollBy(0, 200);");
        
        fileInput.sendKeys("C:\\Users\\ashut\\OneDrive\\Desktop\\Work\\Test Data\\Resumes\\Resumes\\SatishKumar_Janipalli_Rigzone.docx");

		Thread.sleep(2000);
		ClickContinue.click();
		Thread.sleep(5000);
		
		JavascriptExecutor js2 = (JavascriptExecutor) driver;
        js2.executeScript("window.scrollBy(0,400);");
        
        SavePersonal.click();
		Thread.sleep(4000);
		
		JavascriptExecutor js3 = (JavascriptExecutor) driver;
        js3.executeScript("window.scrollBy(0,150);");
        SaveMore.click();
        Thread.sleep(4000);
        
        
        

		
		
	}
}
