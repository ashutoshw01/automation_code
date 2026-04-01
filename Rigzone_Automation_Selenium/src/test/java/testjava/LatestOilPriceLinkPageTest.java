package testjava;

import org.testng.annotations.Test;

public class LatestOilPriceLinkPageTest extends BaseTest {
	
	
	@Test(priority=1)
    public void verifylogin() {
        login.LoginMethod("ashutoshw@ymail.com", "12345678");
        
	}
	
	@Test (priority=2)
	public void oilpricelink () throws InterruptedException {
		oilLink.oilprice();
		
		
		
	}

}
