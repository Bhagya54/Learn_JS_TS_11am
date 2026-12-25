class BaseTest{
    constructor(){
        console.log("Base:Constructor")
    }
    setup(){
        console.log("Base: open browser")
    }

    teardown(){
        console.log("Base:close browser")
    }
}

class UITest extends BaseTest{

    constructor(){
        super();//call the parent constructor
        console.log("UI Test: constructor")
    }

    setup(){
        super.setup();
        console.log("UI:maximize window")
    }

    teardown(){
        console.log("UI:take screenshot")
        super.teardown()
    }
}

//super() - call a constructor of the parent
//super.mName() - call the parent class method

const ui=new UITest();
ui.setup();
ui.teardown();