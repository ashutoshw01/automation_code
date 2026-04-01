package mainjava;

import org.testng.Assert;
import org.testng.annotations.Test;
import testjava.BaseTest;

public class HomeAllLinksPageTest extends BaseTest {

    @Test
    public void verifyAllHyperlinks() {
        login.LoginMethod("ashutoshw@ymail.com", "12345678");

        HomeAllLinksPage homePage = new HomeAllLinksPage(driver);
        int brokenLinks = homePage.printAllLinks();
        Assert.assertEquals(brokenLinks, 0, "❌ Broken links found on the homepage!");
    }

    @Test
    public void clickAllHyperlinksOnRigzone() {
        driver.get("https://www.rigzone.com/");

        HomeAllLinksPage homePage = new HomeAllLinksPage(driver);
        homePage.clickAllLinks();
    }
}
