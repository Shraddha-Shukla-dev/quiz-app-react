import React from "react";

export const Login = () => {
    return (
        <div className="shadow-lg p-5 m-3 rounded **vh-100**">
            <div className="container-lg h-100">
                <div className="shadow-lg p-5 m-3 custom-form d-flex justify-content-center rounded">
                    <form >
                        <div class="column">
                            <div class="col-md-3 text-center">
                                <label for="exampleInputEmail1" className="form-label">Email address</label>
                                <input type="email" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" />
                                <div id="emailHelp" className="custom-form-text">We'll never share your email with anyone else.</div>
                            </div>
                            <div class="col-md-6 mb-3">
                                <label for="exampleInputPassword1" className="form-label">Password</label>
                                <input type="password" className="form-control" id="exampleInputPassword1" />
                            </div>
                            <div class="col-md-6 mb-3">
                                <input type="checkbox" className="form-check-input" id="exampleCheck1" />
                                <label className="form-check-label" for="exampleCheck1">Check me out</label>
                            </div>
                        </div>
                        <button type="submit" className="btn btn-primary">Submit</button>
                    </form>
                </div>
            </div>
        </div>
    )
}