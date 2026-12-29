#pragma once
#include "Modules/ModuleManager.h"

class FMegastructureModule : public IModuleInterface
{
public:
	virtual void StartupModule() override {}
	virtual void ShutdownModule() override {}
};
