
import {Page, Locator,expect} from '@playwright/test';

class medicare {
    page: Page;
    medicare:Locator
    username: Locator;
    password: Locator;
    signin: Locator;
    doctor:Locator;
    register:Locator;
    firstname:Locator;
    lastname:Locator;
    specification:Locator
    department:Locator
    qualification:Locator
    email:Locator
    fees:Locator
    phone:Locator
    date:Locator
    shiftstart:Locator
    shiftend:Locator
    available:Locator
    status:Locator
    create:Locator
    search:Locator
    patients:Locator
    registerbutton:Locator
    pname:Locator
    lname:Locator
    birth:Locator
    gender:Locator
    pemail:Locator
    pPhonne:Locator
    pAddress:Locator
    emergencyphone:Locator
    bloodgroup:Locator
    assignedDoctor:Locator
    rstatus:Locator
    pcreate:Locator
    admitpatient:Locator
    regpatient:Locator
    patient:Locator
    ward:Locator
    availablebed:Locator
    assigndoc:Locator
    note:Locator
    save:Locator
    


    constructor(page: Page) {
        this.page = page;
        this.medicare = page.getByRole('link',{name:"MediCare HMS"}); 
        this.username = page.locator('#username');
        this.password = page.locator('#password');
        this.signin = page.getByRole('button',{name:"Sign in"});

        this.doctor=page.getByTestId('kpi-doctors')
        this.register=page.getByRole('button',{name:"Register doctor"})
        this.firstname=page.locator('#firstName')
        this.lastname=page.locator("#lastName")
        this.specification=page.locator('#specialization')
        this.department=page.locator('#departmentId')
        this.qualification=page.locator('#qualification')
        this.email=page.locator('#email')
        this.phone=page.locator('#phone')
        this.date=page.locator('//input[@name="joiningDate"]')
        this.fees=page.locator('#consultationFee')
        this.shiftstart=page.locator('#shiftStart')
        this.shiftend=page.locator('#shiftEnd')
        this.available=page.locator('#availability')
        this.status=page.locator('#employmentStatus')
        this.create=page.getByRole('button',{name:"Create"})
        this.search=page.getByPlaceholder("Search doctors")

        this.patients = page.getByTestId('nav-patients');
        this.registerbutton=page.getByRole('button',{name:"Register patient"})
        this.pname=page.locator('#firstName')
         this.lname=page.locator('#lastName')
          this.birth=page.locator('//input[@name="dateOfBirth"]')
          this.gender=page.locator('#gender')
          this.pemail=page.locator('#email')
          this.pPhonne=page.locator('#phone')
          this.pAddress=page.locator('#address')
          this.emergencyphone=page.locator('#emergencyContact')
          this.bloodgroup=page.locator('#bloodGroup')
          this.assignedDoctor = page.getByRole('combobox', {name: 'Assigned doctor'});
          this.rstatus=page.locator('#registrationStatus')
          this.pcreate = page.getByRole('button', {
    name: 'Create',
    exact: true
});
          this.admitpatient = page.getByRole('link', {name: 'Admissions',exact: true});
    this.regpatient = page.getByRole('button', {
name: 'Admit patient',exact: true});
        
this.patient = page.locator('#patientId');
this.ward = page.locator('#wardId');
this.availablebed = page.locator('#bedId');
this.assigndoc = page.locator('#doctorId');
this.note = page.locator('#notes');

this.save = page.getByRole('button', {name: 'Save'});


    
}


    async signIn() {
        await this.page.goto('http://185.19.219.65/training-domains/');
         await this.medicare.click()
        await this.username.fill("admin");
        await this.password.fill("admin123");
        await this.signin.click();
    }
    async doc(){
        await this.doctor.click()
        await this.register.click()
    }
    async adddoctor()
    {
        await this.firstname.fill("Raj")
        await this.lastname.fill("Shetty")
        await this.qualification.fill("MD")
        await this.email.fill("chiranth0123@gmail.com")
        await this.phone.fill("8975649823")
        await this.date.fill("2009-05-15");
        await this.fees.fill("500")
        await this.shiftstart.fill("09:00")
        await this.shiftend.fill("16:00")
        

    }
    async selectSpecialization() {
    await this.specification.click();
    await this.page.getByRole('option', {name: 'Cardiology'}).click();
    }
    async selectdepartment()
    {
       await this.department.click();
        await this.page.getByRole('option', {name: 'CARD · Cardiology'}).click();
    }

    async selectAvailable() {
    await this.available.click();

    await this.page.getByRole('option', {name: 'Available'}).click();
    }
   
    async selectstatus() {
    await expect(this.status).toContainText('Active');
}
    async btn() {
    await expect(this.create).toBeVisible();
    await expect(this.create).toBeEnabled();
    await this.create.click();
}
    async searchDoctor() {
    await this.search.fill('Raj');
    await this.page.getByText('Raj')
}
async p1() {
    await this.patients.click();
    await this.registerbutton.click();

    await this.pname.fill("david");
    await this.lname.fill("Johnny");
    await this.birth.fill("2004-08-07");

    await this.gender
        .locator('xpath=following-sibling::select')
        .selectOption('male');

    await this.pemail.fill("alexabn@gmail.com");
    await this.pPhonne.fill("881995909");
    await this.pAddress.fill("Ckm");
    await this.emergencyphone.fill("9289854321");

    await this.bloodgroup
        .locator('xpath=following-sibling::select')
        .selectOption('B+');
    //      .locator('xpath=following-sibling::select')
    // .locator('option')
    // .nth(2)
    //await this.page.locator('#bloodGroup + select').selectOption({ index: 2 });
}
async selectDoctor() {
    await this.assignedDoctor.click();

    await this.page.getByRole('option', {
        name: 'D0001 · Mina Jha-Sinha'
    }).click();
    //await this.page.getByRole('option').nth(0).click();
}
    async registrationstatus() {

    await expect(this.rstatus).toContainText('Active');

    this.pcreate = this.page.getByRole('button', {
        name: 'Create',
        exact: true
    });

    await expect(this.pcreate).toBeVisible();
    await expect(this.pcreate).toBeEnabled();

    await this.pcreate.click();

    await this.page.waitForTimeout(2000);

}


async patientAdmit() {

    await expect(this.page).toHaveURL(/patients/);

    await this.admitpatient.click();

    await expect(this.page).toHaveURL(/admissions/);

    await this.regpatient.click();

    await this.patient.click();
    await this.page.getByRole('option').nth(6).click();

    await this.ward.click();
    await this.page.getByRole('option').nth(0).click();

    await this.availablebed.click();
    await this.page.getByRole('option').nth(4).click();

    await this.assigndoc.click();
    await this.page.getByRole('option').nth(6).click();

    await this.note.fill('Skin allergy');
    await this.save.waitFor({ state: 'attached' });

await this.save.scrollIntoViewIfNeeded();

await expect(this.save).toBeVisible();
await expect(this.save).toBeEnabled();

await this.save.click();
}




}

export default medicare;
