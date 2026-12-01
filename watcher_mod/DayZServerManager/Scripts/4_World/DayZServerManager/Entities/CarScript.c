modded class CarScript
{
	void CarScript()
	{
		DayZServerManagerContainer.registerVehicle(this);
	}

    void ~CarScript()
	{
		DayZServerManagerContainer.unregisterVehicle(this);
    }
}

// Vanilla boats and DayZ 1.30 motorbikes do not inherit CarScript.
modded class BoatScript
{
    void BoatScript()
    {
        DayZServerManagerContainer.registerVehicle(this);
    }

    void ~BoatScript()
    {
        DayZServerManagerContainer.unregisterVehicle(this);
    }
}

modded class MotorbikeScript
{
    void MotorbikeScript()
    {
        DayZServerManagerContainer.registerVehicle(this);
    }

    void ~MotorbikeScript()
    {
        DayZServerManagerContainer.unregisterVehicle(this);
    }
}
