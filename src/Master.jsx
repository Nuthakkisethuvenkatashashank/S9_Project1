import React from 'react'

function Master() {
    return (
        <div>
            <h1>======</h1>
            <fieldset>
            <table>
                <tr>
                    <td colSpan={2}><h2>Registration form</h2></td>
                </tr>
                <tr>
                    <td>User Name</td>
                    <td> <input type="text" width="150px"></input></td>
                </tr>
                <tr>
                    <td>Password</td>
                    <td> <input type="password" width="150px"></input></td>
                </tr>
                <tr>
                    <td> Retype Password</td>
                    <td> <input type= "password" width="150px"></input></td>
                </tr>
                <tr>
                    <td>Add</td>
                    <td> <input type="Add" width="150px"></input></td>
                </tr>
            </table>
            </fieldset>
            <h1>======</h1>
        </div>
    )
}

export default Master
