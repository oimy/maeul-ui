import DesignerPartial from './designer.partial';
import SetupPartial from './setup.partial';
import useWarehouseDesign from './use-warehouse-design';

export default function WarehousePage() {
    const design = useWarehouseDesign();

    if (!design.plan) return <SetupPartial onCreate={design.changeSize} onUploadPlan={design.uploadPlan} />;
    return <DesignerPartial plan={design.plan} design={design} />;
}
