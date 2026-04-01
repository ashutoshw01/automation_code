package testjava;

import org.testng.annotations.Test;

public class RegressionTestRun extends BaseTest {

	@Test(priority = 1)
	public void verifylogin() {
		login.LoginMethod("ashutoshw@ymail.com", "12345678");
		System.out.println("1. Login Successfull");
	}

	@Test(priority = 2)
	public void verifyjobshome() throws InterruptedException {
		jhome.verifyjobhome("oil", driver);
		System.out.println("2. Oil Jobs are searched on rigzone.com");

	}

	@Test(priority = 3)
	public void category() {
		categories.viewcategory();
		System.out.println("3. Jobs categories displayed");

	}

	@Test(priority = 4)
	public void OpenNewsHome() throws InterruptedException {
		readfull.openNewsHome();
		System.out.println("4. Read news article");
	}

	@Test(priority = 5)
	public void oilpricelink() throws InterruptedException {
		oilLink.oilprice();
		System.out.println("5. Oil Prices are displayed");

	}

	@Test(priority = 6)
	public void navigateToEventsHome() {
		// Navigate to the events home page
		ehome.eventhome();
		System.out.println("6. Navigated to Events Home.");
	}

	
	  @Test(priority = 7) public void viewEvent() { // View the specific event
	  ehome.viewevnt();
	  System.out.println("7. Viewed the event and scrolled to the bottom.");
	  
	  }
	 
	  
	@Test(priority = 8)
	public void training() {
		viewtraining.viewtrainingpage();
		System.out.println("8. Navigated to Training page");
	}

	@Test(priority = 9)
	public void equip() throws InterruptedException {
		vweq.viewequipment();
		System.out.println("9. Navigated to equipment page");

	}

	@Test(priority = 10)
	public void checkSocial() {
		socialhome.social();
		System.out.println("10. Navigated to Social home");
	}

	@Test(priority = 11)
	public void rigzoneAIopenee() {
		chtbt.rigzoneAIopen();
		System.out.println("11. Navigated to chatbot");

	}

	
	  @Test(priority = 12) public void sendquestion() throws InterruptedException {
	  snd.sendq("What is drilling?", driver); //
	  System.out.println("12. Got response of question");
	  
	  }
	 
}
