// DayZ 1.30 / current Expansion adapter.
// The former ExpansionVehicleBase is no longer a supported release API.
// The standard watcher handles cars, boats and motorbikes, including
// Expansion vehicles inheriting those classes. Track other wrapper entities
// here without double-registering the standard vehicle classes.
modded class ExpansionVehicle
{
    private EntityAI m_DZSMTrackedEntity;

    override void Init()
    {
        super.Init();

        EntityAI vehicle = GetEntity();
        if (!vehicle)
            return;

        if (vehicle.IsKindOf("CarScript") || vehicle.IsKindOf("BoatScript") || vehicle.IsKindOf("MotorbikeScript"))
            return;

        m_DZSMTrackedEntity = vehicle;
        DayZServerManagerContainer.registerVehicle(vehicle);
    }

    void ~ExpansionVehicle()
    {
        if (m_DZSMTrackedEntity)
            DayZServerManagerContainer.unregisterVehicle(m_DZSMTrackedEntity);
    }
}
