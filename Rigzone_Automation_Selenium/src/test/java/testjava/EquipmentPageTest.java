package testjava;

import org.testng.annotations.Test;

public class EquipmentPageTest extends BaseTest {
	
	
	
	@Test(priority=1)
    public void verifylogin() {
        login.LoginMethod("ashutoshw@ymail.com", "12345678");
        
	}
	
	
	@Test(priority=2)
	public void equip () throws InterruptedException {
		vweq.viewequipment();
			
	}
		
	
	
	
	

}
