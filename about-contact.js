/*================================================*/
/* VITALISREALM — ABOUT & CONTACT JAVASCRIPT     */
/*================================================*/


/*================================================*/
/* GET FORM ELEMENTS                              */
/*================================================*/

const contactForm =
    document.getElementById("contact-form");

const contactResult =
    document.getElementById("contact-result");


/*================================================*/
/* CHECK THAT THE FORM EXISTS                     */
/*================================================*/

if (contactForm && contactResult) {


    /*============================================*/
    /* FORM SUBMISSION                            */
    /*============================================*/

    contactForm.addEventListener(
        "submit",
        function (event) {

            /*
                STOP THE NORMAL FORM SUBMISSION.

                This prevents the browser from
                reloading the page.
            */

            event.preventDefault();


            /*====================================*/
            /* GET INPUTS                         */
            /*====================================*/

            const nameInput =
                document.getElementById(
                    "contact-name"
                );

            const emailInput =
                document.getElementById(
                    "contact-email"
                );

            const subjectInput =
                document.getElementById(
                    "contact-subject"
                );

            const messageInput =
                document.getElementById(
                    "contact-message"
                );


            /*====================================*/
            /* GET VALUES                         */
            /*====================================*/

            const name =
                nameInput.value.trim();

            const email =
                emailInput.value.trim();

            const subject =
                subjectInput.value.trim();

            const message =
                messageInput.value.trim();


            /*====================================*/
            /* REMOVE OLD ERROR STYLES             */
            /*====================================*/

            nameInput.classList.remove(
                "input-error"
            );

            emailInput.classList.remove(
                "input-error"
            );

            subjectInput.classList.remove(
                "input-error"
            );

            messageInput.classList.remove(
                "input-error"
            );

            contactResult.classList.remove(
                "success",
                "error"
            );


            /*====================================*/
            /* VALIDATION                          */
            /*====================================*/

            let hasError = false;


            /*------------------------------------*/
            /* NAME                               */
            /*------------------------------------*/

            if (name === "") {

                nameInput.classList.add(
                    "input-error"
                );

                hasError = true;

            }


            /*------------------------------------*/
            /* EMAIL                              */
            /*------------------------------------*/

            if (email === "") {

                emailInput.classList.add(
                    "input-error"
                );

                hasError = true;

            }
            else if (!emailInput.checkValidity()) {

                emailInput.classList.add(
                    "input-error"
                );

                hasError = true;

            }


            /*------------------------------------*/
            /* SUBJECT                            */
            /*------------------------------------*/

            if (subject === "") {

                subjectInput.classList.add(
                    "input-error"
                );

                hasError = true;

            }


            /*------------------------------------*/
            /* MESSAGE                            */
            /*------------------------------------*/

            if (message === "") {

                messageInput.classList.add(
                    "input-error"
                );

                hasError = true;

            }


            /*====================================*/
            /* ERROR MESSAGE                       */
            /*====================================*/

            if (hasError) {

                contactResult.classList.add(
                    "error"
                );

                contactResult.innerHTML = `

                    <p>

                        <strong>
                            ⚠️ Please check your form.
                        </strong>

                    </p>

                    <p>

                        Make sure all the fields are
                        filled in correctly before
                        submitting.

                    </p>

                `;


                contactResult.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });


                return;

            }


            /*====================================*/
            /* SUCCESS MESSAGE                     */
            /*====================================*/

            contactResult.classList.add(
                "success"
            );

            contactResult.innerHTML = `

                <p>

                    <strong>
                        ✅ Thank you, ${escapeHTML(name)}!
                    </strong>

                </p>

                <p>

                    Your message has been
                    submitted successfully.

                </p>

                <p>

                    <strong>
                        Subject:
                    </strong>

                    ${escapeHTML(subject)}

                </p>

            `;


            /*====================================*/
            /* CLEAR THE FORM FIELDS              */
            /*====================================*/

            /*
                We reset the individual fields
                instead of calling contactForm.reset().

                This is important because calling
                contactForm.reset() would trigger
                the reset event and erase the
                success message.
            */

            nameInput.value = "";

            emailInput.value = "";

            subjectInput.value = "";

            messageInput.value = "";


            /*====================================*/
            /* SCROLL TO SUCCESS MESSAGE           */
            /*====================================*/

            contactResult.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        }
    );


    /*============================================*/
    /* CLEAR FORM BUTTON                          */
    /*============================================*/

    contactForm.addEventListener(
        "reset",
        function () {

            /*
                Wait until the browser has reset
                the form fields.
            */

            setTimeout(
                function () {

                    contactResult.classList.remove(
                        "success",
                        "error"
                    );

                    contactResult.innerHTML = `

                        <p>

                            Your message status
                            will appear here.

                        </p>

                    `;


                    /* Remove error styling */

                    const inputs =
                        contactForm.querySelectorAll(
                            "input, textarea"
                        );


                    inputs.forEach(
                        function (input) {

                            input.classList.remove(
                                "input-error"
                            );

                        }
                    );

                },
                0
            );

        }
    );


    /*============================================*/
    /* REMOVE ERROR WHEN USER TYPES               */
    /*============================================*/

    const contactInputs =
        contactForm.querySelectorAll(
            "input, textarea"
        );


    contactInputs.forEach(
        function (input) {

            input.addEventListener(
                "input",
                function () {

                    input.classList.remove(
                        "input-error"
                    );

                }
            );

        }
    );

}


/*================================================*/
/* ESCAPE HTML                                    */
/*================================================*/

function escapeHTML(text) {

    const element =
        document.createElement("div");


    element.textContent = text;


    return element.innerHTML;

}