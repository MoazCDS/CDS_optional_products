import { _t } from "@web/core/l10n/translation";
import { Component, useState } from "@odoo/owl";
import { Dialog } from "@web/core/dialog/dialog";

export class MultiSelectionPopup extends Component {
    static template = "cds_pos_optional_products.MultiSelectionPopup";
    static components = { Dialog };

    static props = {
        title: { type: String, optional: true },
        list: { type: Array, optional: true },
        getPayload: Function,
        close: Function,
        size: { type: String, optional: true },
    };

    static defaultProps = {
        title: _t("Select items"),
        confirmText: _t("Add"),
        cancelText: _t("Skip"),
        list: [],
        size: "lg",
    };

    setup() {
        this.state = useState({
            selectedIds: this.props.list.filter((i) => i.isSelected).map((i) => i.id) || [],
        });
    }

    toggleItem(itemId) {
        const ids = this.state.selectedIds;
        if (ids.includes(itemId)) {
            this.state.selectedIds = ids.filter((id) => id !== itemId);
        } else {
            this.state.selectedIds = [...ids, itemId];
        }
    }

    computePayload() {
        return this.state.selectedIds
            .map((id) => this.env.services.pos.models["product.product"].get(id))
            .filter((p) => p);
    }

    confirm() {
        this.props.getPayload(this.computePayload());
        this.props.close();
    }

    cancel() {
        this.props.close();
    }
}