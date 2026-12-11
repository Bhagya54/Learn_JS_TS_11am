//app.vwo.com
//Callback hell with 15 callbacks

function openBrowser(callback) {
    setTimeout(function () {
        console.log("Step 1: Open browser")
        callback()
    }, 1000)
}

function goToLoginPage(callback) {
    setTimeout(function () {
        console.log("Step 2: Navigated to app.vwo.com")
        callback()
    }, 2000)
}

function enterUsername(callback) {
    setTimeout(function () {
        console.log("Step 3: Entered username")
        callback()
    }, 1000)
}

function enterPassword(callback) {
    setTimeout(function () {
        console.log("Step 4: Entered password")
        callback()
    }, 1000)
}

function clickLogin(callback) {
    setTimeout(function () {
        console.log("Step 5: Clicked on Login")
        callback()
    }, 1000)
}

function verifyDashboard(callback) {
    setTimeout(function () {
        console.log("Step 6: Verified dashboard")
        callback()
    }, 1000)
}

function clickCampaigns(callback) {
    setTimeout(function () {
        console.log("Step 7: Clicked on Campaigns")
        callback()
    }, 1000)
}

function clickCreateCampaign(callback) {
    setTimeout(function () {
        console.log("Step 8: Clicked on Create Campaign")
        callback()
    }, 1000)
}

function enterCampaignName(callback) {
    setTimeout(function () {
        console.log("Step 9: Entered campaign name")
        callback()
    }, 1000)
}

function enterCampaignUrl(callback) {
    setTimeout(function () {
        console.log("Step 10: Entered campaign URL")
        callback()
    }, 1000)
}

function saveCampaign(callback) {
    setTimeout(function () {
        console.log("Step 11: Saved campaign")
        callback()
    }, 1000)
}

function verifyCampaign(callback) {
    setTimeout(function () {
        console.log("Step 12: Verified campaign is created")
        callback()
    }, 1000)
}

function deleteCampaign(callback) {
    setTimeout(function () {
        console.log("Step 13: Deleted campaign")
        callback()
    }, 1000)
}

function clickLogout(callback) {
    setTimeout(function () {
        console.log("Step 14: Clicked on Logout")
        callback()
    }, 1000)
}

function closeBrowser(callback) {
    setTimeout(function () {
        console.log("Step 15: Closed browser")
        callback()
    }, 1000)
}


openBrowser(function () {
    goToLoginPage(function () {
        enterUsername(function () {
            enterPassword(function () {
                clickLogin(function () {
                    verifyDashboard(function () {
                        clickCampaigns(function () {
                            clickCreateCampaign(function () {
                                enterCampaignName(function () {
                                    enterCampaignUrl(function () {
                                        saveCampaign(function () {
                                            verifyCampaign(function () {
                                                deleteCampaign(function () {
                                                    clickLogout(function () {
                                                        closeBrowser(function () {
                                                            console.log("Test Complete")
                                                        })
                                                    })
                                                })
                                            })
                                        })
                                    })
                                })
                            })
                        })
                    })
                })
            })
        })
    })
})
