package testjava;

import org.openqa.selenium.By;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;
import java.time.Duration;
import java.util.Set;

import org.openqa.selenium.NoSuchWindowException;
import org.openqa.selenium.TimeoutException;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;
import org.testng.annotations.AfterClass;
import org.testng.annotations.BeforeClass;
import org.testng.annotations.BeforeMethod;

import io.github.bonigarcia.wdm.WebDriverManager;
import mainjava.BaseClass;
import mainjava.ChatbotPage;
import mainjava.EquipmentPage;
import mainjava.EventsPage;
import mainjava.JobsByCategoryPage;
import mainjava.JobsSearchPage;
import mainjava.LatestOilPriceLinkPage;
import mainjava.Loginpage;
import mainjava.NewsHomePage;
import mainjava.SocialPage;
import mainjava.TrainingPage;
import mainjava.UploadCVPage;

public class BaseTest extends BaseClass {

    @BeforeClass
    public void initializationWebEnv() {
        WebDriverManager.chromedriver().setup();
        ChromeOptions options = new ChromeOptions();
        options.addArguments("--start-maximized");
        options.addArguments("--disable-notifications");
        // options.addArguments("--headless");

        driver = new ChromeDriver(options);
        driver.manage().timeouts().implicitlyWait(Duration.ofSeconds(10));

        driver.get("https://www.rigzone.com/");

        // Ensure we are on an active window/tab.
        Set<String> windowHandles = driver.getWindowHandles();
        if (!windowHandles.isEmpty()) {
            driver.switchTo().window(windowHandles.iterator().next());
        }

        WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(20));

        try {
            wait.until(ExpectedConditions.elementToBeClickable(By.linkText("SIGN IN"))).click();
        } catch (TimeoutException | NoSuchWindowException e) {
            // fallback: try partial text or uppercase/lowercase alternatives
            try {
                wait.until(ExpectedConditions.elementToBeClickable(By.partialLinkText("Sign"))).click();
            } catch (TimeoutException ex) {
                throw new RuntimeException("Unable to click sign-in link", ex);
            }
        }
    }

    @BeforeMethod
    public void initializePageObjects() {
        login = new Loginpage(driver);
        jhome = new JobsSearchPage(driver);
        chtbt = new ChatbotPage(driver);
        snd = new ChatbotPage(driver);
        readfull = new NewsHomePage(driver);
        oilLink = new LatestOilPriceLinkPage(driver);
        ehome = new EventsPage(driver);
        viewtraining = new TrainingPage(driver);
        vweq = new EquipmentPage(driver);
        categories = new JobsByCategoryPage(driver);
        Hub = new UploadCVPage(driver);
        socialhome = new SocialPage(driver);
    }

    @AfterClass
    public void teardownBrowser() {
        if (driver != null) {
            driver.quit();
        }
    }
}
