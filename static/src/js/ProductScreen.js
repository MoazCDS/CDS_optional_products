import { ProductScreen } from "@point_of_sale/app/screens/product_screen/product_screen";
import { patch } from "@web/core/utils/patch";
import { SelectionPopup } from "@point_of_sale/app/components/popups/selection_popup/selection_popup";
import { makeAwaitable } from "@point_of_sale/app/utils/make_awaitable_dialog";
import { _t } from "@web/core/l10n/translation";
import { MultiSelectionPopup } from "./MultiSelectionPopup";

patch(ProductScreen.prototype, {
    async addProductToOrder(product) {
        if (this.pos.config.optional_products === false) { return super.addProductToOrder(product) }
        const optionalProducts = product.optional_product_ids || [];
        if (optionalProducts.length > 0) {
            const items = optionalProducts.map((p) => {
                return {
                    id: p.id,
                    label: p.display_name,
                    item: p,
                };
            });
            const selected = await makeAwaitable(this.dialog, MultiSelectionPopup, {
                title: _t(`Select Optional Products: Product "${product.display_name}"`),
                list: items,
            })
            if (selected) {
                for (const SelectedProduct of selected) {
                    await this.addProductToOrder(SelectedProduct)
                }
            }
            super.addProductToOrder(product);
        } else { super.addProductToOrder(product); }
    },
});