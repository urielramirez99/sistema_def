import DashboardService from "../services/dashboard.service.js";

class DashboardController {

    async getDashboard(req, res, next) {
        try {
            const dashboard = await DashboardService.getDashboard(req.user);
            res.status(200).json({
                ok: true,
                message: "Dashboard obtenido correctamente",
                payload: dashboard
            });
        } catch (error) {
            next(error);
        }
    }
}

export default new DashboardController();