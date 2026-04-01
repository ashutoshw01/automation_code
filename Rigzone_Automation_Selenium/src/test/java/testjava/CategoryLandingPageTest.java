package testjava;

import mainjava.CategoryLandingPage;

public class CategoryLandingPageTest extends BaseTest {
	
	
	public static void main(String[] args) {
        // Initialize BaseTest (Starts WebDriver)
        BaseTest baseTest = new BaseTest();

        try {
            // Create an instance of CategoryLandingPage
            CategoryLandingPage categoryPage = new CategoryLandingPage(baseTest.driver);

            // Open the Category Landing Page
            categoryPage.openCategoryPage();

            // Click all links on the page
            categoryPage.clickAllLinks();

        } catch (Exception e) {
            System.out.println("⚠️ Test failed due to exception: " + e.getMessage());
        } finally {
            // Close the browser
           
        }
    }
}

