const DriverService =require('./../services/DriverService');

const DriverController = {
    async create (req, res) {
        try {
            const driverData = req.body;

            const newDriver = await DriverService.registerDriver(driverData);

            return res.status(201).json({
                sucess: true,
                message: 'Cadastro de motorista WeGo realizado com sucesso',
                data: newDriver
            });
        } catch (error) {
            console.error('Erro no controller:', error);

            return res.status(400).json({
                sucess: false,
                message: error.message || 'Erro ao cadastrar motorista'
            });
        }
    }
}

module.exports = DriverController;