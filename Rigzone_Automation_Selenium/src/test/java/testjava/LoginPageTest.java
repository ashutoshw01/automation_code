package testjava;


import org.testng.annotations.Test;

public class LoginPageTest extends BaseTest {

    @Test
    public void verifylogin() {
        login.LoginMethod("ashutoshw@ymail.com", "12345678");
    }
    
    

    
}

