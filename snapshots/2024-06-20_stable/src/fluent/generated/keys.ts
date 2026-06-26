import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: 'e6b66483a624401da845b94a4deaac80'
                    }
                    cathay_theme: {
                        table: 'sp_theme'
                        id: '9123ff24c60043039e0911710279c2d9'
                    }
                    cx173: {
                        table: 'x_snc_flight_comma_flight'
                        id: 'af64b790e11e4ea18cabc05026840730'
                    }
                    cx251: {
                        table: 'x_snc_flight_comma_flight'
                        id: '42148c51aafb47498657d16d5c338ec1'
                    }
                    cx290: {
                        table: 'x_snc_flight_comma_flight'
                        id: '1598a421a82749deb8d8ab3123a56cb9'
                    }
                    cx382: {
                        table: 'x_snc_flight_comma_flight'
                        id: '1aa8671dabdb42ec859dec8be0eb1c16'
                    }
                    cx531: {
                        table: 'x_snc_flight_comma_flight'
                        id: '82f173abb6da47bdbf73024ba4aad1f4'
                    }
                    cx756: {
                        table: 'x_snc_flight_comma_flight'
                        id: 'b484923a96584b72bf3c0bb9ca2203dd'
                    }
                    cx841: {
                        table: 'x_snc_flight_comma_flight'
                        id: '49f61d7c56884abe9182ab797285a156'
                    }
                    cx888: {
                        table: 'x_snc_flight_comma_flight'
                        id: '04286b158f0845abaf66cc590428d054'
                    }
                    cx905: {
                        table: 'x_snc_flight_comma_flight'
                        id: '13d38262a30c415c99ed46beb0caf0ee'
                    }
                    fcc_agent_launcher_inst: {
                        table: 'sp_instance'
                        id: '70518d0b346140acba18cad0f6f3730c'
                    }
                    fcc_agent_launcher_widget: {
                        table: 'sp_widget'
                        id: 'cd4854e89eb54cad99a6c529b1da1762'
                    }
                    fcc_ai_agent: {
                        table: 'sn_aia_agent'
                        id: '2bef3b1957a347f8963ee63723189629'
                    }
                    fcc_ai_agent_acl: {
                        table: 'sys_security_acl'
                        id: '6978ba531f5d43a6b9da7ea89b3b78fb'
                    }
                    fcc_ai_summary_inst: {
                        table: 'sp_instance'
                        id: '39056bce904c4f5f93e9a1de84f247a2'
                    }
                    fcc_ai_summary_widget: {
                        table: 'sp_widget'
                        id: '500f8734cf5c4cc293a257d5db2a621e'
                    }
                    fcc_dash_col_main: {
                        table: 'sp_column'
                        id: 'b4233182acfb41559415df9351d75a4e'
                    }
                    fcc_dash_col_side: {
                        table: 'sp_column'
                        id: 'ad701e4b7253473193030fe32550ac34'
                    }
                    fcc_dash_container: {
                        table: 'sp_container'
                        id: '5f029569c16d40acbd312606e92619a8'
                    }
                    fcc_dash_row: {
                        table: 'sp_row'
                        id: '4052943725204ebf8d43f22df39cb0c4'
                    }
                    fcc_detail_col: {
                        table: 'sp_column'
                        id: 'a71aec5d8c7347018b59dfa6db8dc35d'
                    }
                    fcc_detail_container: {
                        table: 'sp_container'
                        id: 'c66f8199d9734568ad003c3515691508'
                    }
                    fcc_detail_row: {
                        table: 'sp_row'
                        id: '43d02133f57949ffa0687c0a5dbaae51'
                    }
                    fcc_flight_board_inst: {
                        table: 'sp_instance'
                        id: '2cea9ba084634d7fa8529c2be18232fe'
                    }
                    fcc_flight_board_widget: {
                        table: 'sp_widget'
                        id: '5613dec5de2245249833f8686af3ff93'
                    }
                    fcc_flight_detail_inst: {
                        table: 'sp_instance'
                        id: '020499de100c4f56a6cd1cceebf5816a'
                    }
                    fcc_flight_detail_widget: {
                        table: 'sp_widget'
                        id: '4111535d9d14474bbcdf5907bc91d060'
                    }
                    fcc_menu: {
                        table: 'sp_instance_menu'
                        id: '7e049150b60f494ca75136385c530508'
                    }
                    fcc_menu_dashboard: {
                        table: 'sp_rectangle_menu_item'
                        id: '7f801842da16454caee8afcc5882e860'
                    }
                    fcc_na_col: {
                        table: 'sp_column'
                        id: '6d2bb1de44454caab4b1ded07a93e819'
                        deleted: false
                    }
                    fcc_na_container: {
                        table: 'sp_container'
                        id: 'ccd43655312d49abac116a1d3364f2d9'
                        deleted: false
                    }
                    fcc_na_dialog_inst: {
                        table: 'sp_instance'
                        id: 'dd36f0a0c0144f0888047f97b8784f78'
                        deleted: false
                    }
                    fcc_na_row: {
                        table: 'sp_row'
                        id: 'c795d89c6e7743318b5450b1fe7bcab1'
                        deleted: false
                    }
                    fcc_va_chat_inst: {
                        table: 'sp_instance'
                        id: '08228c5faca24b7a8e3216c04a191ae0'
                        deleted: true
                    }
                    fcc_va_col: {
                        table: 'sp_column'
                        id: '1c394fbd5a39448c882c4de6ccf651ac'
                        deleted: true
                    }
                    fcc_va_container: {
                        table: 'sp_container'
                        id: '4ddb264e1c32452fb155cba150ec888c'
                        deleted: true
                    }
                    fcc_va_row: {
                        table: 'sp_row'
                        id: '43072d33f1c64ecd971053249a59c626'
                        deleted: true
                    }
                    package_json: {
                        table: 'sys_module'
                        id: 'edd11061ef1941b2be673725a4dc7988'
                    }
                    x_snc_flight_comma_portal: {
                        table: 'sp_portal'
                        id: 'fbaae35ba38b44eaa22126ecbe2a047b'
                    }
                }
                composite: [
                    {
                        table: 'sys_dictionary'
                        id: '0005c8a06dbd4d8a8f81a28e2ea559dd'
                        key: {
                            name: 'x_snc_flight_comma_config'
                            element: 'currency_code'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '00c9e31bf46442d5980f070f2fb95627'
                        key: {
                            name: 'x_snc_flight_comma_flight_incident'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0125ede8b89542f5b6168bb3f07c8f3c'
                        key: {
                            name: 'x_snc_flight_comma_flight_incident'
                            element: 'incident'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_aia_agent_tool_m2m'
                        id: '01c1172e691442c39e420b549ebe3654'
                        key: {
                            agent: '2bef3b1957a347f8963ee63723189629'
                            tool: '1d9d210fda1c441187da0f92a0e45f4e'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '01e5475523a44d21b070fb497380385e'
                        key: {
                            name: 'x_snc_flight_comma_flight'
                            element: 'status'
                            value: 'on_time'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '09e54f35e3e5496abdef8bd25c72afda'
                        key: {
                            name: 'x_snc_flight_comma_flight'
                            element: 'passenger_count'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0a766cdc971143629676bec348c810a2'
                        key: {
                            name: 'x_snc_flight_comma_flight'
                            element: 'gate'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_aia_agent_tool_m2m'
                        id: '0caf020a9d30446a84e72aa5f6e01b41'
                        key: {
                            agent: '2bef3b1957a347f8963ee63723189629'
                            tool: '3b8c4f4fc3e022100e94313a05013167'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '108dd8897b8a45fb8482fa05795e2e1e'
                        key: {
                            name: 'x_snc_flight_comma_flight'
                            element: 'status'
                            value: 'delayed'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '10912188afaa4d9ab78a8353461f2cfb'
                        key: {
                            name: 'x_snc_flight_comma_flight_incident'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '111112971f614279bbc5ef407cacce71'
                        key: {
                            name: 'x_snc_flight_comma_flight'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '132ec454b86c47a386d133008c899dfc'
                        key: {
                            name: 'x_snc_flight_comma_flight'
                            element: 'financial_exposure_hkd'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '168b9aebf14b46c7a210e37dd8617986'
                        key: {
                            name: 'x_snc_flight_comma_flight'
                            element: 'arrival_time'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '175c868411e648ba9685acf3ef1bd2d8'
                        key: {
                            name: 'x_snc_flight_comma_config'
                            element: 'financial_formula'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1d2190e6fc064491abcfa9c2e3691e74'
                        key: {
                            name: 'x_snc_flight_comma_flight'
                            element: 'arrival_time'
                        }
                    },
                    {
                        table: 'sn_aia_tool'
                        id: '1d9d210fda1c441187da0f92a0e45f4e'
                        key: {
                            name: 'Analyze Flight Impact'
                        }
                    },
                    {
                        table: 'sn_aia_agent_tool_m2m'
                        id: '202abb4732b24874bee6abc1d533d2ce'
                        key: {
                            agent: '2bef3b1957a347f8963ee63723189629'
                            tool: 'd55359ee10cb43cbbf80ea5c25f0cf84'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2245d5c676c0409fbf7edb906891cc4e'
                        key: {
                            name: 'x_snc_flight_comma_flight_incident'
                            element: 'flight'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '23a5862f5b604f8cb8e92c1f673490c2'
                        key: {
                            name: 'x_snc_flight_comma_flight'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '240095827f4540b1a8f7f29bf880125a'
                        key: {
                            name: 'x_snc_flight_comma_flight'
                            element: 'delay_reason'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '27c67f0447ac4d569ae7c55f95ebcfb4'
                        key: {
                            name: 'x_snc_flight_comma_flight'
                            element: 'delay_minutes'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2af06a8a0a8949ddab98f18d9730d903'
                        key: {
                            name: 'x_snc_flight_comma_config'
                            element: 'cost_per_passenger_minute_hkd'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2fb0a24b27bf4a7782f7561cd584da02'
                        deleted: false
                        key: {
                            name: 'x_snc_flight_comma_flight_incident'
                            element: 'impact_level'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '39c842c9d2b141c2b2aeb19d646af1d0'
                        key: {
                            name: 'x_snc_flight_comma_config'
                            element: 'financial_formula'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '483117c9d5834294a22dadf9e874a05f'
                        key: {
                            name: 'x_snc_flight_comma_flight'
                            element: 'departure_time'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4feb321ff3c847ebb68344bc3036f81a'
                        key: {
                            name: 'x_snc_flight_comma_flight'
                            element: 'status'
                            value: 'at_risk'
                        }
                    },
                    {
                        table: 'sn_aia_agent_config'
                        id: '520a5c53eb1548b4b6dce19fdccfdf3a'
                        key: {
                            agent: '2bef3b1957a347f8963ee63723189629'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5de2c870cdf74c0e873d164459c3d556'
                        key: {
                            name: 'x_snc_flight_comma_flight'
                            element: 'arrival_airport'
                        }
                    },
                    {
                        table: 'sn_aia_tool'
                        id: '6a369b1188e6446f84203ca074fcb63f'
                        deleted: true
                        key: {
                            name: 'Lookup Flights'
                        }
                    },
                    {
                        table: 'sp_page'
                        id: '6d259f25ab224ef3b662fc4f386f1aee'
                        key: {
                            id: 'fcc_flight_detail'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6dd22a6b94fb42f794ec6e2a839285df'
                        key: {
                            name: 'x_snc_flight_comma_flight'
                            element: 'ai_summary'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '6df9b9e11e994b078b6634dc6bb65595'
                        key: {
                            name: 'x_snc_flight_comma_flight_incident'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '70f0906fdd8b41a0ac266a14008c1083'
                        key: {
                            name: 'x_snc_flight_comma_flight'
                            element: 'delay_reason'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_aia_version'
                        id: '7613fd1cccd646ac888f02cc37edb7d4'
                        key: {
                            target_id: '2bef3b1957a347f8963ee63723189629'
                            version_name: 'V1'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '768dd4372a1e404cb6b8098c4de89ab4'
                        key: {
                            name: 'x_snc_flight_comma_flight'
                            element: 'terminal'
                        }
                    },
                    {
                        table: 'sp_page'
                        id: '7b8646675e47471681e8f900830c3b51'
                        key: {
                            id: 'fcc_dashboard'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7dffb23dad9f4a6e979b24c1ca8ebb9c'
                        key: {
                            name: 'x_snc_flight_comma_flight'
                            element: 'arrival_airport'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_aia_agent_tool_m2m'
                        id: '7eaf7ed934db49b9b11b821bdb4c16bc'
                        key: {
                            agent: '2bef3b1957a347f8963ee63723189629'
                            tool: 'e0287a57d8644d27bdd061aaa14395ad'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7f33fc912c4b4281b84d39643f5d3265'
                        key: {
                            name: 'x_snc_flight_comma_flight'
                            element: 'financial_exposure_hkd'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '85a003136c044dffa88ebae80918d561'
                        key: {
                            name: 'x_snc_flight_comma_flight'
                            element: 'departure_airport'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '86700de2eb974e2d81d8b1e95eb7a0c4'
                        key: {
                            name: 'x_snc_flight_comma_flight'
                            element: 'flight_number'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8697e677131d4d2794c0bdfc82ad28a1'
                        key: {
                            name: 'x_snc_flight_comma_config'
                            element: 'cost_per_passenger_minute_hkd'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '89c5b4ea01394b7cb8527a296c7cecd1'
                        key: {
                            name: 'x_snc_flight_comma_flight'
                            element: 'ai_summary'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '8da5f6024ac74597b58b77422cb11e9e'
                        key: {
                            name: 'x_snc_flight_comma_config'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '96864559b66245f291a845e055cf335a'
                        key: {
                            name: 'x_snc_flight_comma_flight'
                            element: 'flight_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_aia_tool'
                        id: '999609d9e5a64e8097fad94651507661'
                        key: {
                            name: 'Calculate Passenger Compensation'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a477263965044b3facd7449a39ffec7c'
                        key: {
                            name: 'x_snc_flight_comma_flight_incident'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a65e6c79805744d8b17133f723520cf9'
                        deleted: false
                        key: {
                            name: 'x_snc_flight_comma_flight_incident'
                            element: 'impact_level'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ae9510a7ea104b3bb2ebf78f0a786558'
                        key: {
                            name: 'x_snc_flight_comma_flight'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sn_aia_agent_tool_m2m'
                        id: 'b526fe0fbbb44bb8ab7ac61cd83e420b'
                        deleted: true
                        key: {
                            agent: '2bef3b1957a347f8963ee63723189629'
                            tool: '6a369b1188e6446f84203ca074fcb63f'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b95a5ab7a13c4a72919ea80f7d4b73c6'
                        key: {
                            name: 'x_snc_flight_comma_config'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b9d21a4f6e8f4434b69a0198a1359ac8'
                        key: {
                            name: 'x_snc_flight_comma_flight'
                            element: 'flight_date'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'bd4f7eb63f3644a49eba3cad0b21e159'
                        key: {
                            name: 'x_snc_flight_comma_flight'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'be15ac004cfc45aca9d5d54b352853eb'
                        key: {
                            name: 'x_snc_flight_comma_flight'
                            element: 'status'
                            value: 'departed'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'be44047ff0514f5d9796413802bb99ce'
                        key: {
                            name: 'x_snc_flight_comma_flight'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'bfd1f4cad01a489f8d2131a2897b8a6f'
                        key: {
                            name: 'x_snc_flight_comma_flight'
                            element: 'terminal'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'c3f7350782ef4fbebaab11ccfc3af8f2'
                        key: {
                            name: 'x_snc_flight_comma_flight'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'c5a16afce1164c6ab0a6f40cb682be9a'
                        key: {
                            name: 'x_snc_flight_comma_config'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'cbf3e804c0ca457d9e46bdfd055a0d1b'
                        key: {
                            name: 'x_snc_flight_comma_flight_incident'
                            element: 'flight'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'cf3c0741b6a542a7b5fa6f8efff94b03'
                        key: {
                            name: 'x_snc_flight_comma_flight'
                            element: 'departure_time'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_aia_agent_tool_m2m'
                        id: 'cfc48d3afb6342b88077768519423a5b'
                        key: {
                            agent: '2bef3b1957a347f8963ee63723189629'
                            tool: '999609d9e5a64e8097fad94651507661'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd2a916936bc347ceb82b3ad9c886acd5'
                        key: {
                            name: 'x_snc_flight_comma_flight'
                            element: 'gate'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd42d9f0e2b124e2b89563e33259ba067'
                        key: {
                            name: 'x_snc_flight_comma_flight'
                            element: 'passenger_count'
                        }
                    },
                    {
                        table: 'sys_agent_access_role_configuration'
                        id: 'd489197947380bd0873506f1d16d4395'
                        key: {
                            agent: '2bef3b1957a347f8963ee63723189629'
                        }
                    },
                    {
                        table: 'sn_aia_tool'
                        id: 'd55359ee10cb43cbbf80ea5c25f0cf84'
                        key: {
                            name: 'Get Linked Incidents'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd9b29878ff5f4635b5d709b91a050360'
                        key: {
                            name: 'x_snc_flight_comma_flight'
                            element: 'status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'dd42537e84a14ca88f2a23a21b16d86e'
                        key: {
                            name: 'x_snc_flight_comma_flight'
                            element: 'flight_number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'de5eb24b89dc4301b9cda3f4ba1c35e9'
                        key: {
                            name: 'x_snc_flight_comma_flight'
                            element: 'departure_airport'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'de7d9f7d5d4d46cc809b5a5e9398b24e'
                        key: {
                            name: 'x_snc_flight_comma_flight'
                            element: 'delay_minutes'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_aia_tool'
                        id: 'e0287a57d8644d27bdd061aaa14395ad'
                        key: {
                            name: 'Assess Route Risk'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ec1227a852e842da944bcb0e8415e4f6'
                        key: {
                            name: 'x_snc_flight_comma_flight'
                            element: 'status'
                            value: 'resolved'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f174974fe4cc45b0890599619b9ed900'
                        key: {
                            name: 'x_snc_flight_comma_flight_incident'
                            element: 'incident'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'fb795da3146a4be49f15d5846fd6f5c9'
                        key: {
                            name: 'x_snc_flight_comma_config'
                            element: 'currency_code'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'fcea723fa5c54987b2c0d07a413c8e5c'
                        key: {
                            name: 'x_snc_flight_comma_config'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                ]
            }
        }
    }
}
