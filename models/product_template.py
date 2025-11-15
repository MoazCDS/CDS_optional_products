from odoo import models, fields, api

class ProductTemplate(models.Model):
    _inherit = 'product.template'

    optional_product_ids = fields.Many2many('product.product', string="Optional Products")

    @api.model
    def _load_pos_data_fields(self, config):
        fields = super()._load_pos_data_fields(config)
        fields += ['optional_product_ids']
        return fields