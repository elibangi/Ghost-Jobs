import * as users from './api/users/index.js';
export default (app) => {
    app.use('/api/users', users.router);
    app.route("/")
        .get((req, res) => {
            res.send("Ghost Jobs API");
        });
}
